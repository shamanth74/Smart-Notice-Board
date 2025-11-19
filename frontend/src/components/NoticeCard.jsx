import { useState } from 'react'
import dayjs from 'dayjs'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'

function NoticeCard({ notice }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const maxDescriptionLength = 150
  const isLongDescription = notice.description?.length > maxDescriptionLength
  const trimmedDescription = isLongDescription
    ? notice.description.substring(0, maxDescriptionLength) + '...'
    : notice.description

  const formatDate = (date) => {
    if (!date) return 'No end date'
    return dayjs(date).format('MMM D, YYYY')
  }

  const formatDateTime = (date) => {
    if (!date) return 'N/A'
    return dayjs(date).format('MMM D, YYYY [at] h:mm A')
  }

  return (
    <>
      <Card className={notice.pinned ? 'border-2 border-yellow-400 bg-yellow-50/50' : ''}>
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle className="text-xl">{notice.title}</CardTitle>
            {notice.pinned && (
              <span className="px-2 py-1 text-xs font-semibold bg-yellow-400 text-yellow-900 rounded">
                PINNED
              </span>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="text-sm text-muted-foreground">
              <p>
                <span className="font-medium">Start:</span>{' '}
                {formatDate(notice.startDate)}
              </p>
              {notice.endDate ? (
                <p>
                  <span className="font-medium">End:</span>{' '}
                  {formatDate(notice.endDate)}
                </p>
              ) : (
                <p className="text-green-600 font-medium">Ongoing</p>
              )}
            </div>
            <div className="text-sm">
              <p className="text-foreground">{trimmedDescription}</p>
            </div>
          </div>
        </CardContent>
        {isLongDescription && (
          <CardFooter>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsModalOpen(true)}
            >
              Read More
            </Button>
          </CardFooter>
        )}
      </Card>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{notice.title}</DialogTitle>
            <DialogDescription>
              <div className="space-y-1 mt-2">
                <p>
                  <span className="font-medium">Start Date:</span>{' '}
                  {formatDateTime(notice.startDate)}
                </p>
                {notice.endDate ? (
                  <p>
                    <span className="font-medium">End Date:</span>{' '}
                    {formatDateTime(notice.endDate)}
                  </p>
                ) : (
                  <p className="text-green-600 font-medium">No end date (Ongoing)</p>
                )}
                {notice.pinned && (
                  <p className="text-yellow-600 font-medium">Pinned Notice</p>
                )}
              </div>
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {notice.description}
            </p>
          </div>
          <DialogFooter>
            <Button onClick={() => setIsModalOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default NoticeCard

