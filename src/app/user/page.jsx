"use client";

import { useState } from "react";
import {
  HomeIcon,
  UserCircleIcon,
  CreditCardIcon,
  CalendarDaysIcon,
  ChatBubbleLeftRightIcon,
  Bars3Icon,
  XMarkIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";
import PanelSidebar from "@/components/sidebars/PanelSidebar";
import Panel from "@/components/user/Panel";

export default function UserDashboard() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "داشبورد", icon: <HomeIcon className="w-5 h-5" />, href: "#" },
    {
      name: "پروفایل کاربری",
      icon: <UserCircleIcon className="w-5 h-5" />,
      href: "/user/profile",
    },
    {
      name: "پرداخت‌ها و تراکنش‌ها",
      icon: <CreditCardIcon className="w-5 h-5" />,
      href: "/user/payments",
    },
    {
      name: "برنامه‌ها و رزروها",
      icon: <CalendarDaysIcon className="w-5 h-5" />,
      href: "/user/reservations",
    },
    {
      name: "مشاوره‌های من",
      icon: <ChatBubbleLeftRightIcon className="w-5 h-5" />,
      href: "/user/consultations",
    },
    {
      name: "خروج",
      icon: <ArrowRightOnRectangleIcon className="w-5 h-5" />,
      href: "/logout",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f4f4]">
      {/* Sidebar Desktop */}
      <PanelSidebar title="پنل کاربری" menuItems={menuItems} />

      <Panel />
    </div>
  );
}
