"use client";
import { useState } from "react";
import {
  HomeIcon,
  UserPlusIcon,
  UsersIcon,
  ChartBarIcon,
  WalletIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import PanelSidebar from "@/components/sidebars/PanelSidebar";
import Panel from "@/components/agent/Panel";

export default function AgentDashboard() {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { name: "داشبورد", icon: <HomeIcon className="w-5 h-5" />, href: "#" },
    {
      name: "لیست مشتریان من",
      icon: <UsersIcon className="w-5 h-5" />,
      href: "/agent/customers",
    },
    {
      name: "لینک دعوت و معرفی",
      icon: <UserPlusIcon className="w-5 h-5" />,
      href: "/agent/referral",
    },
    {
      name: "درصد پورسانت و میزان درآمد",
      icon: <ChartBarIcon className="w-5 h-5" />,
      href: "/agent/commission",
    },
    {
      name: "درخواست تسویه حساب",
      icon: <WalletIcon className="w-5 h-5" />,
      href: "/agent/withdraw",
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
      <PanelSidebar title="پنل نماینده" menuItems={menuItems} />

      <Panel />
    </div>
  );
}
