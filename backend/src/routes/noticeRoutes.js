import express from 'express';
import {
  getActiveNotices,
  getAllNotices,
  getNoticeById,
  createNotice,
  updateNotice,
  deleteNotice,
} from '../controllers/noticeController.js';
import { authenticate, requireAdmin } from '../middlewares/auth.js';

const router = express.Router();

/**
 * @route   GET /api/notices
 * @desc    Get active notices with pagination
 * @access  Public
 */
router.get('/', getActiveNotices);

/**
 * @route   GET /api/notices/all
 * @desc    Get all notices (admin only)
 * @access  Private (Admin)
 */
router.get('/all', authenticate, requireAdmin, getAllNotices);

/**
 * @route   GET /api/notices/:id
 * @desc    Get single notice by ID
 * @access  Public
 */
router.get('/:id', getNoticeById);

/**
 * @route   POST /api/notices
 * @desc    Create new notice (admin only)
 * @access  Private (Admin)
 */
router.post('/', authenticate, requireAdmin, createNotice);

/**
 * @route   PUT /api/notices/:id
 * @desc    Update notice (admin only)
 * @access  Private (Admin)
 */
router.put('/:id', authenticate, requireAdmin, updateNotice);

/**
 * @route   DELETE /api/notices/:id
 * @desc    Delete notice (admin only)
 * @access  Private (Admin)
 */
router.delete('/:id', authenticate, requireAdmin, deleteNotice);

export default router;

