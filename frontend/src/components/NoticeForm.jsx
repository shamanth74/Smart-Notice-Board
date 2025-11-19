import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
import { createNotice, updateNotice } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Toast, useToast } from '@/components/ui/toast'

function NoticeForm({ open, onClose, notice }) {
  const navigate = useNavigate()
  const { toast, showToast, hideToast } = useToast()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (open) {
      if (notice) {
        // Edit mode - populate form with notice data
        reset({
          title: notice.title || '',
          description: notice.description || '',
          startDate: notice.startDate
            ? dayjs(notice.startDate).format('YYYY-MM-DDTHH:mm')
            : '',
          endDate: notice.endDate
            ? dayjs(notice.endDate).format('YYYY-MM-DDTHH:mm')
            : '',
          pinned: notice.pinned || false,
        })
      } else {
        // Create mode - reset form
        reset({
          title: '',
          description: '',
          startDate: dayjs().format('YYYY-MM-DDTHH:mm'),
          endDate: '',
          pinned: false,
        })
      }
    }
  }, [open, notice, reset])

  const handleFormSubmit = async (data) => {
    try {
      setIsSubmitting(true)
      
      const formattedData = {
        title: data.title.trim(),
        description: data.description.trim(),
        startDate: new Date(data.startDate).toISOString(),
        endDate: data.endDate ? new Date(data.endDate).toISOString() : null,
        pinned: data.pinned || false,
      }

      if (notice) {
        // Update existing notice
        await updateNotice(notice._id, formattedData)
        showToast('Notice updated successfully!', 'success')
      } else {
        // Create new notice
        await createNotice(formattedData)
        showToast('Notice created successfully!', 'success')
      }

      // Close modal if used as modal
      if (onClose) {
        onClose()
      }

      // Redirect to admin dashboard if not already there (after a short delay to show toast)
      setTimeout(() => {
        if (window.location.pathname !== '/admin/dashboard') {
          navigate('/admin/dashboard', { replace: true })
        }
      }, 500)
    } catch (error) {
      showToast(
        error.response?.data?.message || 'Failed to save notice. Please try again.',
        'error'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={hideToast}
        />
      )}

      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{notice ? 'Edit Notice' : 'Create New Notice'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="title" className="text-sm font-medium">
                Title <span className="text-destructive">*</span>
              </label>
              <Input
                id="title"
                {...register('title', {
                  required: 'Title is required',
                  minLength: {
                    value: 3,
                    message: 'Title must be at least 3 characters',
                  },
                })}
                className={errors.title ? 'border-destructive' : ''}
                placeholder="Enter notice title"
              />
              {errors.title && (
                <p className="text-sm text-destructive">{errors.title.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="description" className="text-sm font-medium">
                Description <span className="text-destructive">*</span>
              </label>
              <textarea
                id="description"
                {...register('description', {
                  required: 'Description is required',
                  minLength: {
                    value: 10,
                    message: 'Description must be at least 10 characters',
                  },
                })}
                className={`flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                  errors.description ? 'border-destructive' : ''
                }`}
                placeholder="Enter notice description"
              />
              {errors.description && (
                <p className="text-sm text-destructive">{errors.description.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="startDate" className="text-sm font-medium">
                  Start Date <span className="text-destructive">*</span>
                </label>
                <Input
                  id="startDate"
                  type="datetime-local"
                  {...register('startDate', {
                    required: 'Start date is required',
                  })}
                  className={errors.startDate ? 'border-destructive' : ''}
                />
                {errors.startDate && (
                  <p className="text-sm text-destructive">{errors.startDate.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="endDate" className="text-sm font-medium">
                  End Date (Optional)
                </label>
                <Input
                  id="endDate"
                  type="datetime-local"
                  {...register('endDate')}
                  placeholder="Leave empty for ongoing notice"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="pinned"
                {...register('pinned')}
                className="h-4 w-4 rounded border-gray-300"
              />
              <label htmlFor="pinned" className="text-sm font-medium cursor-pointer">
                Pin this notice (appears at top)
              </label>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Saving...' : notice ? 'Update Notice' : 'Create Notice'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default NoticeForm
