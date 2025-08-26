import {
  Home,
  Star,
  MessageSquare,
  Users,
  Folder,
  Archive,
  HelpCircle,
  Settings,
} from "lucide-react";

const navItems = [
  { icon: <Home size={22} />, label: "Home", node: "#" },
  { icon: <Star size={22} />, label: "Favorites", node: "#Fav" },
];

function NavItem({ item }) {
  return (
    <li className="group relative">
      <a
        href={item.node || "#"}
        className="flex items-center justify-center p-2 text-gray-500 rounded-xl transition-all duration-300 group-hover:bg-blue-500 group-hover:text-white"
      >
        {item.icon}
        <span className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 bg-white text-blue-600 shadow-md px-3 py-1 rounded-xl whitespace-nowrap transition-all duration-300">
          {item.label}
        </span>
      </a>
    </li>
  );
}

export default function BottomNav() {
  return (
    <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-white shadow-lg rounded-2xl px-4 py-2 flex items-center space-x-6">
      <ul className="flex items-center space-x-6">
        {navItems.map((item, idx) => (
          <NavItem key={idx} item={item} />
        ))}
      </ul>
    </nav>
  );
}