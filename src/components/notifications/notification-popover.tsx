"use client";

import { useEffect, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getNotifications, markAllNotificationsAsRead } from "@/actions/notifications";
import { useLanguage } from "@/components/i18n/language-provider";
import { NotificationItem } from "./notification-item";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";

interface Notification {
  id: string;
  type: string;
  isRead: boolean;
  createdAt: Date;
  triggerUser: {
    name: string | null;
    image: string | null;
  } | null;
}

export function NotificationPopover() {
  const { t } = useLanguage();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchNotifs = async () => {
      const data = await getNotifications();
      if (isMounted) {
        const typedData = data as unknown as Notification[];
        setNotifications(typedData);
        setUnreadCount(typedData.filter((n) => !n.isRead).length);
      }
    };

    fetchNotifs();

    const interval = setInterval(fetchNotifs, 30000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) {
      getNotifications().then((data) => {
        const typedData = data as unknown as Notification[];
        setNotifications(typedData);
        setUnreadCount(typedData.filter((n) => !n.isRead).length);
      });
    }
  };

  const handleMarkAllRead = async () => {
    await markAllNotificationsAsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);
    toast.success(t.nav.allNotificationsRead);
  };

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={t.nav.notifications}
          className="relative h-10 w-10 rounded-full"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-[min(20rem,calc(100vw-2rem))] p-0" align="end">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h4 className="text-sm font-semibold">{t.nav.notifications}</h4>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 gap-1 px-2 text-xs text-muted-foreground hover:text-foreground"
              onClick={handleMarkAllRead}
            >
              <CheckCheck className="h-3.5 w-3.5" />
              {t.nav.markAllRead}
            </Button>
          )}
        </div>

        <ScrollArea className="h-[300px]">
          {notifications.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-muted-foreground">
              <Bell className="mb-2 h-7 w-7 opacity-25" />
              <p className="text-xs">{t.nav.noNotifications}</p>
            </div>
          ) : (
            <div className="p-1">
              {notifications.map((notif) => (
                <NotificationItem
                  key={notif.id}
                  notification={notif}
                  onClose={() => setIsOpen(false)}
                />
              ))}
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}