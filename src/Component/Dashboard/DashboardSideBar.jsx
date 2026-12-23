"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { PersonFill } from "@gravity-ui/icons";
import { CiCirclePlus } from "react-icons/ci";
import { FaCarSide } from "react-icons/fa";
import { LuLayoutGrid } from "react-icons/lu";
import { SiBookingdotcom } from "react-icons/si";

const dashboardItems = {
  owner: [
    { name: "Overview", href: "/dashboard/owner/overview", icon: LuLayoutGrid },
    { name: "Add Vehicle", href: "/dashboard/owner/add-vehicles", icon: CiCirclePlus },
    { name: "My Vehicles", href: "/dashboard/owner/my-vehicles", icon: FaCarSide },
    { name: "Booking", href: "/dashboard/owner/booking", icon: SiBookingdotcom },
  ],
  admin: [
    { name: "Overview", href: "/dashboard/admin/overview", icon: LuLayoutGrid },
    { name: "USERS", href: "/dashboard/admin/manage-user", icon: PersonFill },
    { name: "Vehicles", href: "/dashboard/admin/manage-recipe", icon: FaCarSide },
    { name: "Booking and Payment", href: "/dashboard/admin/reports", icon: SiBookingdotcom },
  ],
};

export default function DashboardSideBar() {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const role = session?.user?.role || "owner";
  const items = dashboardItems[role] || dashboardItems.owner;

  return (
    <aside className="flex h-screen w-[255px] shrink-0 flex-col border-r border-gray-200 bg-white">
      {/* Brand Header */}
      <Link
        href="/"
        className="flex h-16 items-center gap-2.5 border-b border-gray-200 px-4 no-underline"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0d5c50]">
          <svg
            width="20"
            height="14"
            viewBox="0 0 20 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M3 12L6.5 2H11L7.5 12H3Z" fill="white" />
            <path d="M10.5 12L14 2H18.5L15 12H10.5Z" fill="white" />
          </svg>
        </div>
        <span className="text-xl font-bold tracking-tight text-gray-900">
          RideRent.
        </span>
      </Link>

      {/* Navigation Items */}
      <nav className="flex flex-col gap-1.5 p-3">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#e6f2ef] font-semibold text-[#0d5c50]"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive ? "text-[#0d5c50]" : "text-gray-500"
                }`}
              />
              <span className="truncate">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}