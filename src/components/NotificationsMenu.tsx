"use client"

import { useEffect } from "react"
import { Bell, Check } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { useGetNotificationsQuery, useMarkNotificationAsReadMutation, useMarkAllNotificationsAsReadMutation } from "@/lib/services/api"
import { useAuth } from "@/lib/hooks/useAuth"

import { toast } from "sonner"

interface Notification {
  _id: string
  message: string
  type: 'TASK_ASSIGNED' | 'TASK_CREATED' | 'TASK_STATUS_CHANGED' | 'TASK_UPDATED' | 'TASK_DELETED'
  isRead: boolean
  createdAt: string
}

const NotificationsMenu = () => {
  const { user } = useAuth()
  const { data: notificationsData, isLoading, refetch: refetchNotifications } = useGetNotificationsQuery()
  const [markAsReadMutation] = useMarkNotificationAsReadMutation()
  const [markAllAsReadMutation] = useMarkAllNotificationsAsReadMutation()

  const notifications = (notificationsData?.data || []).filter(n => !n.isRead)
  const unreadCount = notifications.length

  const markAsRead = async (id: string) => {
    try {
      await markAsReadMutation(id)
    } catch (error) {
      console.error('Failed to mark notification as read:', error)
    }
  }

  const markAllAsRead = async () => {
    try {
      await markAllAsReadMutation()
    } catch (error) {
      console.error('Failed to mark all notifications as read:', error)
    }
  }

  // Set up automatic refresh of notifications
  useEffect(() => {
    if (typeof window === 'undefined' || !user) return;
    
    // Set up a polling interval to refresh notifications periodically
    const intervalId = setInterval(() => {
      refetchNotifications();
    }, 30000); // Refresh every 30 seconds
    
    return () => {
      clearInterval(intervalId);
    };
  }, [user, refetchNotifications])

  // Only render on client side to avoid hydration issues
  if (typeof window === 'undefined') {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button id="notifications-trigger" variant="outline" size="icon" className="relative cursor-pointer">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <div className="flex items-center justify-between p-2 border-b">
          <h2 className="font-semibold">Notifications</h2>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={markAllAsRead}>
              <Check className="h-4 w-4 mr-1" />
              Mark all as read
            </Button>
          )}
        </div>
        <div className="max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="p-4 text-center text-gray-500">
              Loading notifications...
            </div>
          ) : notifications.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              No notifications
            </div>
          ) : (
            notifications.map((notification) => (
              <DropdownMenuItem 
                key={notification._id} 
                className={`flex items-start p-3 cursor-pointer ${!notification.isRead ? 'bg-gray-50' : ''}`}
                onClick={() => !notification.isRead && markAsRead(notification._id)}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm ${notification.isRead ? 'text-gray-500' : 'font-medium'}`}>
                      {notification.message}
                    </p>
                    {!notification.isRead && <Check className="h-4 w-4 text-gray-400" />}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(notification.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </DropdownMenuItem>
            ))
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default NotificationsMenu