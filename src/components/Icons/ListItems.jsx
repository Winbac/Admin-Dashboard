import { Home, Users, UserCircle, Calendar, Settings } from "lucide-react";

const ListItems = [
  {
    id: 1,
    name: "Dashboard",
    icon: Home,
    path: "/",
  },
  {
    id: 2,
    name: "Teachers",
    icon: Users,
    path: "/teachers",
  },
  {
    id: 3,
    name: "Students",
    icon: UserCircle,
    path: "/students",
  },
  {
    id: 4,
    name: "Attendance",
    icon: Calendar,
    path: "/attendance",
  },
  {
    id: 5,
    divider: "SETTINGS",
  },
  {
    id: 6,
    name: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

export default ListItems;
