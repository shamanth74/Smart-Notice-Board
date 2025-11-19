import { useState, useEffect } from 'react'
import { getNotices } from '@/lib/api'
import NoticeCard from '@/components/NoticeCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

function Home() {
  const [notices, setNotices] = useState([])
  const [filteredNotices, setFilteredNotices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState(null)
  const itemsPerPage = 6

  // Fetch notices on component mount
  useEffect(() => {
    fetchNotices()
  }, [])

  // Filter and paginate notices when search query or notices change
  useEffect(() => {
    filterAndPaginateNotices()
  }, [searchQuery, notices, currentPage])

  const fetchNotices = async () => {
    try {
      setLoading(true)
      setError(null)
      // Fetch with a higher limit to get all active notices for client-side filtering
      const data = await getNotices(1, 100)
      setNotices(data.notices || [])
      setPagination(data.pagination)
    } catch (err) {
      setError('Failed to load notices. Please try again later.')
      console.error('Error fetching notices:', err)
    } finally {
      setLoading(false)
    }
  }

  const filterAndPaginateNotices = () => {
    let filtered = [...notices]

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (notice) =>
          notice.title?.toLowerCase().includes(query) ||
          notice.description?.toLowerCase().includes(query)
      )
    }

    // Separate pinned and unpinned notices
    const pinned = filtered.filter((notice) => notice.pinned)
    const unpinned = filtered.filter((notice) => !notice.pinned)

    // Combine: pinned first, then unpinned
    const sorted = [...pinned, ...unpinned]

    // Apply pagination
    const startIndex = (currentPage - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    const paginated = sorted.slice(startIndex, endIndex)

    setFilteredNotices(paginated)

    // Update pagination info
    const totalPages = Math.ceil(sorted.length / itemsPerPage)
    setPagination({
      page: currentPage,
      limit: itemsPerPage,
      total: sorted.length,
      pages: totalPages,
    })
  }

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value)
    setCurrentPage(1) // Reset to first page on search
  }

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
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

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto">
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive">Error</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{error}</p>
              <Button onClick={fetchNotices} className="mt-4">
                Try Again
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const totalFiltered = searchQuery.trim()
    ? filteredNotices.length + (pagination?.total - filteredNotices.length)
    : pagination?.total || 0
  const totalPages = pagination?.pages || 1

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Smart Notice Board
          </h1>
          <p className="text-muted-foreground">
            Stay updated with the latest announcements
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <Input
            type="text"
            placeholder="Search notices by title or description..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="max-w-md"
          />
        </div>

        {/* Notices Grid */}
        {filteredNotices.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">
                {searchQuery.trim()
                  ? 'No notices found matching your search.'
                  : 'No active notices at the moment.'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {filteredNotices.map((notice) => (
                <NoticeCard key={notice._id} notice={notice} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <span className="text-sm text-muted-foreground px-4">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            )}

            {/* Results Count */}
            <div className="text-center mt-4 text-sm text-muted-foreground">
              {searchQuery.trim() ? (
                <p>
                  Showing {filteredNotices.length} of {totalFiltered} results
                </p>
              ) : (
                <p>Total: {pagination?.total || 0} active notices</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Home
