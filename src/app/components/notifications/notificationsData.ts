// notificationsData.ts
export type NotificationItemType = {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  type: "pending" | "confirmed" | "wallet" | "cancelled" | "policy";
  read: boolean;
};

export const notificationsData: NotificationItemType[] = [
  {
    id: "1",
    title: "Booking Pending Approval",
    description: "Your train booking BK001236 is waiting for admin approval",
    timeAgo: "2 hours ago",
    type: "pending",
    read: false,
  },
  {
    id: "2",
    title: "Booking Confirmed",
    description: "Your flight booking BK001234 has been confirmed",
    timeAgo: "1 day ago",
    type: "confirmed",
    read: false,
  },
  {
    id: "3",
    title: "Wallet Credited",
    description: "₹5,000 has been added to your wallet",
    timeAgo: "2 days ago",
    type: "wallet",
    read: true,
  },
  {
    id: "4",
    title: "Booking Cancelled",
    description: "Your bus booking BK001238 has been cancelled",
    timeAgo: "3 days ago",
    type: "cancelled",
    read: true,
  },
  {
    id: "5",
    title: "Policy Update",
    description: "Corporate travel policy has been updated. Please review.",
    timeAgo: "1 week ago",
    type: "policy",
    read: true,
  },
];
