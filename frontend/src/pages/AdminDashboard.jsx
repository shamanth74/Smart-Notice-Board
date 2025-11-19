import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
import {
  getAllNotices,
  deleteNotice,
  logout,
  getCurrentUser,
} from '@/lib/api'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import NoticeForm from '@/components/NoticeForm'

function AdminDashboard() {
  const navigate = useNavigate()
  const [notices, setNotices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingNotice, setEditingNotice] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const user = getCurrentUser()

  useEffect(() => {
    fetchNotices()
  }, [])

  const fetchNotices = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getAllNotices(1, 100) // Get all notices
      setNotices(data.notices || [])
    } catch (err) {
      setError('Failed to load notices. Please try again.')
      console.error('Error fetching notices:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = () => {
    setEditingNotice(null)
    setIsFormOpen(true)
  }

  const handleEdit = (notice) => {
    setEditingNotice(notice)
    setIsFormOpen(true)
  }

  const handleFormClose = () => {
    setIsFormOpen(false)
    setEditingNotice(null)
    fetchNotices() // Refresh list after form closes
  }

  const handleDelete = async (id) => {
    try {
      setError(null)
      await deleteNotice(id)
      setDeleteConfirm(null)
      await fetchNotices() // Refresh list
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete notice.')
      setDeleteConfirm(null)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/admin/login', { replace: true })
  }

  const formatDate = (date) => {
    if (!date) return 'No end date'
    return dayjs(date).format('MMM D, YYYY [at] h:mm A')
  }

  const isActive = (notice) => {
    const now = new Date()
    const startDate = new Date(notice.startDate)
    const endDate = notice.endDate ? new Date(notice.endDate) : null

    return (
      startDate <= now && (endDate === null || endDate >= now)
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">Loading notices...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Welcome, {user?.email || 'Admin'}
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleCreate}>Create Notice</Button>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <Card className="mb-6 border-destructive">
            <CardContent className="pt-6">
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}

        {/* Notices List */}
        {notices.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No notices found.</p>
              <Button onClick={handleCreate} className="mt-4">
                Create Your First Notice
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {notices.map((notice) => (
              <Card
                key={notice._id}
                className={notice.pinned ? 'border-2 border-yellow-400' : ''}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-xl">{notice.title}</CardTitle>
                        {notice.pinned && (
                          <span className="px-2 py-1 text-xs font-semibold bg-yellow-400 text-yellow-900 rounded">
                            PINNED
                          </span>
                        )}
                        {isActive(notice) ? (
                          <span className="px-2 py-1 text-xs font-semibold bg-green-100 text-green-800 rounded">
                            ACTIVE
                          </span>
                        ) : (
                          <span className="px-2 py-1 text-xs font-semibold bg-gray-100 text-gray-800 rounded">
                            EXPIRED
                          </span>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p>
                          <span className="font-medium">Start:</span> {formatDate(notice.startDate)}
                        </p>
                        {notice.endDate ? (
                          <p>
                            <span className="font-medium">End:</span> {formatDate(notice.endDate)}
                          </p>
                        ) : (
                          <p className="text-green-600 font-medium">Ongoing (no end date)</p>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(notice)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => setDeleteConfirm(notice._id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm whitespace-pre-wrap">{notice.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Delete Confirmation Dialog */}
        {deleteConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <Card className="w-full max-w-md mx-4">
              <CardHeader>
                <CardTitle>Confirm Delete</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Are you sure you want to delete this notice? This action cannot be undone.
                </p>
              </CardContent>
              <div className="p-6 pt-0 flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setDeleteConfirm(null)}
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => handleDelete(deleteConfirm)}
                >
                  Delete
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Notice Form Modal */}
        <NoticeForm
          open={isFormOpen}
          onClose={handleFormClose}
          notice={editingNotice}
        />
      </div>
    </div>
  )
}

export default AdminDashboard
