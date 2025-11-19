import Notice from '../models/Notice.js';

/**
 * @route   GET /api/notices
 * @desc    Get active notices with pagination
 * @access  Public
 */
export const getActiveNotices = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Get active notices using the model's static method
    const query = Notice.active();

    // Get total count for pagination
    const total = await Notice.countDocuments({
      startDate: { $lte: new Date() },
      $or: [
        { endDate: null },
        { endDate: { $gte: new Date() } },
      ],
    });

    // Apply pagination and sort by pinned first, then by createdAt (newest first)
    const notices = await query
      .sort({ pinned: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec();

    res.status(200).json({
      notices,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/notices/all
 * @desc    Get all notices (admin only)
 * @access  Private (Admin)
 */
export const getAllNotices = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Get total count
    const total = await Notice.countDocuments();

    // Get all notices with pagination
    const notices = await Notice.find()
      .sort({ pinned: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec();

    res.status(200).json({
      notices,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/notices/:id
 * @desc    Get single notice by ID
 * @access  Public
 */
export const getNoticeById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const notice = await Notice.findById(id);

    if (!notice) {
      return res.status(404).json({
        message: 'Notice not found',
      });
    }

    res.status(200).json({ notice });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid notice ID',
      });
    }
    next(error);
  }
};

/**
 * @route   POST /api/notices
 * @desc    Create new notice (admin only)
 * @access  Private (Admin)
 */
export const createNotice = async (req, res, next) => {
  try {
    const { title, description, startDate, endDate, pinned } = req.body;

    // Validate required fields
    if (!title || !description || !startDate) {
      return res.status(400).json({
        message: 'Title, description, and startDate are required',
      });
    }

    // Parse dates
    const parsedStartDate = new Date(startDate);
    const parsedEndDate = endDate ? new Date(endDate) : null;

    // Validate dates
    if (isNaN(parsedStartDate.getTime())) {
      return res.status(400).json({
        message: 'Invalid startDate format',
      });
    }

    if (parsedEndDate && isNaN(parsedEndDate.getTime())) {
      return res.status(400).json({
        message: 'Invalid endDate format',
      });
    }

    // Validate date logic
    if (parsedEndDate && parsedEndDate < parsedStartDate) {
      return res.status(400).json({
        message: 'endDate must be after startDate',
      });
    }

    // Create notice
    const notice = await Notice.create({
      title: title.trim(),
      description: description.trim(),
      startDate: parsedStartDate,
      endDate: parsedEndDate,
      pinned: pinned || false,
    });

    res.status(201).json({
      message: 'Notice created successfully',
      notice,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: Object.values(error.errors).map((err) => err.message).join(', '),
      });
    }
    next(error);
  }
};

/**
 * @route   PUT /api/notices/:id
 * @desc    Update notice (admin only)
 * @access  Private (Admin)
 */
export const updateNotice = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, startDate, endDate, pinned } = req.body;

    // Find notice
    const notice = await Notice.findById(id);

    if (!notice) {
      return res.status(404).json({
        message: 'Notice not found',
      });
    }

    // Prepare update object
    const updateData = {};

    if (title !== undefined) {
      updateData.title = title.trim();
    }
    if (description !== undefined) {
      updateData.description = description.trim();
    }
    if (startDate !== undefined) {
      const parsedStartDate = new Date(startDate);
      if (isNaN(parsedStartDate.getTime())) {
        return res.status(400).json({
          message: 'Invalid startDate format',
        });
      }
      updateData.startDate = parsedStartDate;
    }
    if (endDate !== undefined) {
      if (endDate === null || endDate === '') {
        updateData.endDate = null;
      } else {
        const parsedEndDate = new Date(endDate);
        if (isNaN(parsedEndDate.getTime())) {
          return res.status(400).json({
            message: 'Invalid endDate format',
          });
        }
        updateData.endDate = parsedEndDate;
      }
    }
    if (pinned !== undefined) {
      updateData.pinned = pinned;
    }

    // Validate date logic if both dates are being updated
    const finalStartDate = updateData.startDate || notice.startDate;
    const finalEndDate = updateData.endDate !== undefined ? updateData.endDate : notice.endDate;

    if (finalEndDate && finalEndDate < finalStartDate) {
      return res.status(400).json({
        message: 'endDate must be after startDate',
      });
    }

    // Update notice
    const updatedNotice = await Notice.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: 'Notice updated successfully',
      notice: updatedNotice,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid notice ID',
      });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: Object.values(error.errors).map((err) => err.message).join(', '),
      });
    }
    next(error);
  }
};

/**
 * @route   DELETE /api/notices/:id
 * @desc    Delete notice (admin only)
 * @access  Private (Admin)
 */
export const deleteNotice = async (req, res, next) => {
  try {
    const { id } = req.params;

    const notice = await Notice.findByIdAndDelete(id);

    if (!notice) {
      return res.status(404).json({
        message: 'Notice not found',
      });
    }

    res.status(200).json({
      message: 'Notice deleted successfully',
      notice,
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid notice ID',
      });
    }
    next(error);
  }
};

