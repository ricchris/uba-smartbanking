
"use client";

import { usePathname, useRouter } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { collection, orderBy, query } from "firebase/firestore";
import React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { UserNav } from "./user-nav";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import type { Notification } from "@/lib/types";
import { Skeleton } from "../ui/skeleton";

function getTitleFromPath(path: string) {
  if (path.startsWith('/dashboard')) return "Dashboard";
  const pathName = path.split("/").pop();
  if (!pathName) return "Dashboard";
  return pathName.charAt(0).toUpperCase() + pathName.slice(1);
}

export default function Header() {
  const { isMobile } = useSidebar();
  const pathname = usePathname();
  const router = useRouter();
  const title = getTitleFromPath(pathname);
  const { user } = useUser();
  const firestore = useFirestore();

  const notificationsQuery = useMemoFirebase(
    () => user ? query(collection(firestore, `users/${user.uid}/notifications`), orderBy("timestamp", "desc")) : null,
    [user, firestore]
  );
  const { data: notifications, isLoading } = useCollection<Notification>(notificationsQuery);

  const hasUnread = notifications?.some(n => !n.isRead);
  
  const handleSearch = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      const query = event.currentTarget.value;
      router.push(`/transactions?search=${query}`);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:px-6">
      {isMobile && (
        <SidebarTrigger className="sm:hidden -ml-2 h-8 w-8" />
      )}

      <h1 className="text-2xl font-headline font-semibold tracking-tight hidden md:block">
        {title}
      </h1>

      <div className="relative ml-auto flex-1 md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search transactions..."
          className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
          onKeyDown={handleSearch}
        />
      </div>
      
      <div className="flex items-center gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              <span className="sr-only">Toggle notifications</span>
              {hasUnread && (
                <span className="absolute top-0 right-0 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <Card className="border-0">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Notifications</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="flex flex-col">
                  {isLoading ? (
                    <div className="p-4 space-y-2">
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  ) : notifications && notifications.length > 0 ? (
                    notifications.map((notification, index) => (
                      <div key={notification.id}>
                        <div className={cn("p-4 hover:bg-accent", !notification.isRead && "bg-accent/50")}>
                          <p className="font-semibold">{notification.message.split('-')[0]}</p>
                          <p className="text-sm text-muted-foreground">{notification.message.split('-')[1]}</p>
                        </div>
                        {index < notifications.length - 1 && <Separator />}
                      </div>
                    ))
                  ) : (
                    <p className="p-4 text-sm text-muted-foreground text-center">No notifications yet.</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </PopoverContent>
        </Popover>

        <UserNav />
      </div>
    </header>
  );
}
