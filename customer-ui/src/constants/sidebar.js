import {
  LayoutDashboard,
  CarFront,
  History,
  UserRound,
  Inbox,
} from "lucide-react";

export const CUSTOMER_NAVIGATION = [
  {
    label: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    label: "My Ride",
    path: "/journey/current",
    icon: CarFront,
  },
  {
    label: "Ride History",
    path: "/history",
    icon: History,
  },
  {
    label: "Profile",
    path: "/profile",
    icon: UserRound,
  },
];

export const DRIVER_NAVIGATION = [
  {
    label: "Dashboard",
    path: "/driver",
    icon: LayoutDashboard,
  },
  {
    label: "Ride Requests",
    path: "/driver/requests",
    icon: Inbox,
  },
  {
    label: "Current Ride",
    path: "/driver/current",
    icon: CarFront,
  },
  {
    label: "Ride History",
    path: "/driver/history",
    icon: History,
  },
  {
    label: "Profile",
    path: "/driver/profile",
    icon: UserRound,
  },
];
