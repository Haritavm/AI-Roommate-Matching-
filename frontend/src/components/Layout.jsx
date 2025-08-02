import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Home,
  Users,
  MessageCircle,
  BarChart3,
  LogOut,
  Plus,
  User,
  Building,
  Settings,
  Mic,
  Shield,
  Bell,
} from "lucide-react";
// import Header from "./Header";

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const isAdmin = user?.role === "admin";

  // Get user type from localStorage
  const userType = localStorage.getItem("userType") || "roommate";

  const navLinks = [
    { to: "/dashboard", label: "Dashboard", icon: Home, primary: true },
    {
      to: "/voice-survey",
      label: "Voice Survey",
      icon: Mic,
    },
    {
      to: "/rooms",
      label: userType === "apartment" ? "Apartments" : "Rooms",
      icon: Building,
    },
    {
      to: "/rooms/add",
      label: userType === "apartment" ? "Add Apartment" : "Add Room",
      icon: Plus,
    },
    { to: "/chat", label: "Chat", icon: MessageCircle },
    {
      to: "/results",
      label:
        userType === "apartment" ? "Apartment Matches" : "Matching Results",
      icon: BarChart3,
    },
  ];

  const adminLinks = [
    { to: "/admin", label: "Admin Dashboard", icon: Shield, primary: true },
  ];

  const Footer = () => (
    <footer className="w-full bg-secondary-100 text-secondary-900 py-4 px-6 text-center border-t border-secondary-200 mt-auto">
      <span className="font-semibold">
        {userType === "apartment" ? "ApartmentMatch" : "RoomMatch"} &copy;{" "}
        {new Date().getFullYear()} &mdash; All rights reserved.
      </span>
    </footer>
  );

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-72 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col shadow-xl">
          {/* Logo/Brand Section */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <Link to="/dashboard" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  {userType === "apartment" ? "ApartmentMatch" : "VoiceHarmony"}
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  AI Roommate Matcher
                </p>
              </div>
            </Link>
          </div>

          {/* User Profile Section */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {user?.name || "User"}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                  {user?.role || "Member"}
                </p>
              </div>
              <div className="w-2 h-2 bg-success-500 rounded-full"></div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {/* Primary Navigation */}
            <div className="space-y-1">
              {navLinks.map((link) => {
                const isActive =
                  location.pathname === link.to ||
                  (link.to !== "/dashboard" &&
                    location.pathname.startsWith(link.to));
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 font-medium gap-3 group ${
                      isActive
                        ? link.primary
                          ? "bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg"
                          : "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                    }`}
                  >
                    <link.icon
                      className={`w-5 h-5 ${
                        isActive && link.primary
                          ? "text-white"
                          : isActive
                          ? "text-primary-600 dark:text-primary-400"
                          : "text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300"
                      }`}
                    />
                    <span className="text-sm">{link.label}</span>
                    {link.primary && (
                      <div className="ml-auto">
                        <div className="w-2 h-2 bg-white/30 rounded-full"></div>
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Admin Section */}
            {isAdmin && (
              <div className="pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="px-4 py-2">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Administration
                  </p>
                </div>
                <div className="space-y-1">
                  {adminLinks.map((link) => {
                    const isActive =
                      location.pathname === link.to ||
                      (link.to !== "/admin" &&
                        location.pathname.startsWith(link.to));
                    return (
                      <Link
                        key={link.to}
                        to={link.to}
                        className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 font-medium gap-3 group ${
                          isActive
                            ? "bg-gradient-to-r from-warning-500 to-error-500 text-white shadow-lg"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white"
                        }`}
                      >
                        <link.icon
                          className={`w-5 h-5 ${
                            isActive
                              ? "text-white"
                              : "text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300"
                          }`}
                        />
                        <span className="text-sm">{link.label}</span>
                        {isActive && (
                          <div className="ml-auto">
                            <div className="w-2 h-2 bg-white/30 rounded-full"></div>
                          </div>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </nav>

          {/* Bottom Section */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={logout}
              className="flex items-center w-full px-4 py-3 rounded-xl transition-all duration-200 font-medium gap-3 text-gray-700 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 group"
            >
              <LogOut className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-red-500 dark:group-hover:text-red-400" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
          {/* Top Bar */}
          <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {navLinks.find((link) => location.pathname === link.to)
                    ?.label ||
                    adminLinks.find((link) => location.pathname === link.to)
                      ?.label ||
                    "Dashboard"}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Welcome back, {user?.name}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Bell className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Page Content */}
          <div className="flex-1 p-6">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
