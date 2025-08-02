import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Home,
  BarChart3,
  UserPlus,
  Settings,
  Eye,
  Edit,
  MapPin,
  Camera,
  Star,
  TrendingUp,
  Activity,
  Calendar,
  Filter,
  Search,
  Download,
  Building,
  UserCheck,
  AlertCircle,
  CheckCircle,
  Clock,
  DollarSign,
  Trash2,
  Plus,
  Bell,
} from "lucide-react";
import { useMatching } from "../context/MatchingContext";

const AdminDashboard = () => {
  const { existingUsers, availableRooms, matchingResults } = useMatching();
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "users", label: "User Management", icon: Users },
    { id: "apartments", label: "Apartment Listings", icon: Building },
    { id: "analytics", label: "Match Analytics", icon: TrendingUp },
  ];

  const stats = [
    {
      title: "Total Users",
      value: existingUsers.length,
      icon: Users,
      color: "primary",
      change: "+12%",
      changeType: "increase",
    },
    {
      title: "Active Listings",
      value: availableRooms.length,
      icon: Building,
      color: "success",
      change: "+5%",
      changeType: "increase",
    },
    {
      title: "Successful Matches",
      value: matchingResults.length,
      icon: UserCheck,
      color: "accent",
      change: "+23%",
      changeType: "increase",
    },
    {
      title: "Occupancy Rate",
      value: `${Math.round(
        (availableRooms.reduce((acc, room) => acc + room.occupancy, 0) /
          availableRooms.reduce((acc, room) => acc + room.maxOccupancy, 0)) *
          100
      )}%`,
      icon: BarChart3,
      color: "warning",
      change: "+8%",
      changeType: "increase",
    },
    {
      title: "Monthly Revenue",
      value:
        "$" +
        availableRooms
          .reduce(
            (acc, room) =>
              acc +
              parseInt(room.price.replace(/[^0-9]/g, "")) * room.occupancy,
            0
          )
          .toLocaleString(),
      icon: DollarSign,
      color: "success",
      change: "+15%",
      changeType: "increase",
    },
    {
      title: "Pending Applications",
      value: Math.floor(existingUsers.length * 0.3),
      icon: Clock,
      color: "warning",
      change: "-2%",
      changeType: "decrease",
    },
    {
      title: "Match Success Rate",
      value: "87%",
      icon: TrendingUp,
      color: "primary",
      change: "+4%",
      changeType: "increase",
    },
    {
      title: "Average Response Time",
      value: "2.4h",
      icon: Activity,
      color: "accent",
      change: "-12%",
      changeType: "decrease",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="w-full flex items-center justify-between px-8 py-6 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-pink-500 text-2xl mr-1">❤️</span>
          <span className="font-bold text-2xl text-purple-700">
            VoiceHarmony Admin
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
            <span className="text-purple-700 font-medium">Admin</span>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-sm min-h-screen">
          <nav className="p-6">
            <div className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? "bg-purple-100 text-purple-700 font-medium"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-600">
              Manage users, apartments, and view matching analytics
            </p>
          </motion.div>

          {/* Stats Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-200"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}
                    >
                      <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                    </div>
                    <div
                      className={`flex items-center space-x-1 text-sm font-medium ${
                        stat.changeType === "increase"
                          ? "text-success-600 dark:text-success-400"
                          : "text-error-600 dark:text-error-400"
                      }`}
                    >
                      <TrendingUp
                        className={`w-4 h-4 ${
                          stat.changeType === "decrease" ? "rotate-180" : ""
                        }`}
                      />
                      <span>{stat.change}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      activeTab === tab.id
                        ? "bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow-sm"
                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Recent Activity */}
                  <div className="card">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Recent Activity
                      </h3>
                      <button className="text-primary-600 dark:text-primary-400 text-sm font-medium hover:underline">
                        View All
                      </button>
                    </div>
                    <div className="space-y-4">
                      {matchingResults.slice(0, 5).map((match, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                        >
                          <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                            <Star className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              New match: {match.existingUser.name} (
                              {match.compatibilityScore}% compatibility)
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              Room: {match.suggestedRoom.name}
                            </p>
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            2h ago
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Quick Actions
                    </h3>
                    <div className="space-y-3">
                      <button className="w-full flex items-center space-x-3 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors">
                        <UserPlus className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        <span className="text-gray-900 dark:text-white font-medium">
                          Add New User
                        </span>
                      </button>
                      <button className="w-full flex items-center space-x-3 p-3 bg-success-50 dark:bg-success-900/20 rounded-lg hover:bg-success-100 dark:hover:bg-success-900/30 transition-colors">
                        <Plus className="w-5 h-5 text-success-600 dark:text-success-400" />
                        <span className="text-gray-900 dark:text-white font-medium">
                          Add New Listing
                        </span>
                      </button>
                      <button className="w-full flex items-center space-x-3 p-3 bg-accent-50 dark:bg-accent-900/20 rounded-lg hover:bg-accent-100 dark:hover:bg-accent-900/30 transition-colors">
                        <Download className="w-5 h-5 text-accent-600 dark:text-accent-400" />
                        <span className="text-gray-900 dark:text-white font-medium">
                          Export Reports
                        </span>
                      </button>
                      <button className="w-full flex items-center space-x-3 p-3 bg-warning-50 dark:bg-warning-900/20 rounded-lg hover:bg-warning-100 dark:hover:bg-warning-900/30 transition-colors">
                        <Settings className="w-5 h-5 text-warning-600 dark:text-warning-400" />
                        <span className="text-gray-900 dark:text-white font-medium">
                          System Settings
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* System Status */}
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    System Status
                  </h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="flex items-center space-x-3 p-4 bg-success-50 dark:bg-success-900/20 rounded-lg">
                      <CheckCircle className="w-6 h-6 text-success-600 dark:text-success-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          All Systems Operational
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Last checked: 2 min ago
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-4 bg-warning-50 dark:bg-warning-900/20 rounded-lg">
                      <AlertCircle className="w-6 h-6 text-warning-600 dark:text-warning-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          3 Pending Reviews
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Requires attention
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                      <Activity className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          Server Load: 23%
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Optimal performance
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "users" && (
              <div className="space-y-6">
                {/* User Management Header */}
                <div className="card">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        User Management ({existingUsers.length} users)
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Manage user accounts, profiles, and permissions
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button className="btn-secondary text-sm px-4 py-2">
                        <Download className="w-4 h-4 mr-2" />
                        Export
                      </button>
                      <button className="btn-primary text-sm px-4 py-2">
                        <UserPlus className="w-4 h-4 mr-2" />
                        Add User
                      </button>
                    </div>
                  </div>

                  {/* Search and Filters */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search users..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option>All Status</option>
                      <option>Active</option>
                      <option>Pending</option>
                      <option>Inactive</option>
                    </select>
                    <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option>All Locations</option>
                      <option>Mumbai</option>
                      <option>Delhi</option>
                      <option>Bangalore</option>
                    </select>
                  </div>

                  {/* Users Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-gray-700">
                          <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">
                            User
                          </th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">
                            Status
                          </th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">
                            Age
                          </th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">
                            Occupation
                          </th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">
                            Location
                          </th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">
                            Joined
                          </th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {existingUsers.map((user, index) => (
                          <tr
                            key={user.id}
                            className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                          >
                            <td className="py-4 px-4">
                              <div className="flex items-center space-x-3">
                                <img
                                  src={user.photo}
                                  alt={user.name}
                                  className="w-10 h-10 rounded-full object-cover"
                                />
                                <div>
                                  <p className="font-medium text-gray-900 dark:text-white">
                                    {user.name}
                                  </p>
                                  <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {user.cleanliness}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <span
                                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  index % 3 === 0
                                    ? "bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-200"
                                    : index % 3 === 1
                                    ? "bg-warning-100 text-warning-800 dark:bg-warning-900 dark:text-warning-200"
                                    : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                                }`}
                              >
                                {index % 3 === 0
                                  ? "Active"
                                  : index % 3 === 1
                                  ? "Pending"
                                  : "Inactive"}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-gray-900 dark:text-white">
                              {user.age}
                            </td>
                            <td className="py-4 px-4 text-gray-900 dark:text-white">
                              {user.occupation}
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center space-x-1">
                                <MapPin className="w-4 h-4 text-gray-500" />
                                <span className="text-gray-900 dark:text-white">
                                  {user.location}
                                </span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-gray-900 dark:text-white">
                              {new Date(
                                Date.now() -
                                  Math.random() * 30 * 24 * 60 * 60 * 1000
                              ).toLocaleDateString()}
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex items-center space-x-2">
                                <button
                                  className="p-1 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
                                  title="View Profile"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button
                                  className="p-1 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
                                  title="Edit User"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button
                                  className="p-1 text-gray-400 hover:text-error-600 dark:hover:text-error-400"
                                  title="Delete User"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination */}
                  <div className="flex items-center justify-between mt-6">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      Showing 1 to {existingUsers.length} of{" "}
                      {existingUsers.length} results
                    </p>
                    <div className="flex items-center space-x-2">
                      <button className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700">
                        Previous
                      </button>
                      <button className="px-3 py-1 text-sm bg-primary-600 text-white rounded">
                        1
                      </button>
                      <button className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700">
                        Next
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "apartments" && (
              <div className="space-y-6">
                {/* Apartment Listings Header */}
                <div className="card">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Apartment Listings ({availableRooms.length} properties)
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Manage property listings, availability, and pricing
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <button className="btn-secondary text-sm px-4 py-2">
                        <Filter className="w-4 h-4 mr-2" />
                        Filter
                      </button>
                      <button className="btn-primary text-sm px-4 py-2">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Listing
                      </button>
                    </div>
                  </div>

                  {/* Listing Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-primary-50 dark:bg-primary-900/20 p-4 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Building className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          Total Listings
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                        {availableRooms.length}
                      </p>
                    </div>
                    <div className="bg-success-50 dark:bg-success-900/20 p-4 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-5 h-5 text-success-600 dark:text-success-400" />
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          Available
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                        {
                          availableRooms.filter(
                            (room) => room.occupancy < room.maxOccupancy
                          ).length
                        }
                      </p>
                    </div>
                    <div className="bg-warning-50 dark:bg-warning-900/20 p-4 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-5 h-5 text-warning-600 dark:text-warning-400" />
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          Pending
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                        3
                      </p>
                    </div>
                    <div className="bg-error-50 dark:bg-error-900/20 p-4 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <AlertCircle className="w-5 h-5 text-error-600 dark:text-error-400" />
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          Full
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                        {
                          availableRooms.filter(
                            (room) => room.occupancy >= room.maxOccupancy
                          ).length
                        }
                      </p>
                    </div>
                  </div>

                  {/* Search and Filters */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search properties..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option>All Status</option>
                      <option>Available</option>
                      <option>Full</option>
                      <option>Pending</option>
                    </select>
                    <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option>All Locations</option>
                      <option>Mumbai</option>
                      <option>Delhi</option>
                      <option>Bangalore</option>
                    </select>
                  </div>
                </div>

                {/* Apartment Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {availableRooms.map((room) => (
                    <motion.div
                      key={room.id}
                      whileHover={{ y: -5 }}
                      className="card overflow-hidden"
                    >
                      <div className="relative">
                        <img
                          src={room.photos[0]}
                          alt={room.name}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-sm font-semibold text-primary-600 dark:text-primary-400 shadow-lg">
                          {room.price}
                        </div>
                        <div
                          className={`absolute top-4 left-4 px-2 py-1 rounded-full text-xs font-medium text-white shadow-lg ${
                            room.occupancy >= room.maxOccupancy
                              ? "bg-error-500"
                              : room.occupancy / room.maxOccupancy > 0.8
                              ? "bg-warning-500"
                              : "bg-success-500"
                          }`}
                        >
                          {room.occupancy}/{room.maxOccupancy}
                        </div>
                        <div className="absolute bottom-4 left-4 bg-black/50 text-white px-2 py-1 rounded text-xs">
                          Floor {room.floor}
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                            {room.name}
                          </h4>
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              room.occupancy >= room.maxOccupancy
                                ? "bg-error-100 text-error-800 dark:bg-error-900 dark:text-error-200"
                                : "bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-200"
                            }`}
                          >
                            {room.occupancy >= room.maxOccupancy
                              ? "Full"
                              : "Available"}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 mb-3">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">
                            {room.location}
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm line-clamp-2">
                          {room.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {room.amenities.slice(0, 2).map((amenity, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs rounded-full"
                            >
                              {amenity}
                            </span>
                          ))}
                          {room.amenities.length > 2 && (
                            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                              +{room.amenities.length - 2} more
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            <span className="font-semibold">
                              {room.occupancy}/{room.maxOccupancy}
                            </span>{" "}
                            occupants
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              className="p-1 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              className="p-1 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
                              title="Edit Listing"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              className="p-1 text-gray-400 hover:text-error-600 dark:hover:text-error-400"
                              title="Delete Listing"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "analytics" && (
              <div className="space-y-6">
                {/* Analytics Header */}
                <div className="card">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Match Analytics
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Comprehensive insights into matching performance and
                        user behavior
                      </p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm">
                        <option>Last 7 days</option>
                        <option>Last 30 days</option>
                        <option>Last 3 months</option>
                        <option>Last year</option>
                      </select>
                      <button className="btn-secondary text-sm px-4 py-2">
                        <Download className="w-4 h-4 mr-2" />
                        Export Report
                      </button>
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="bg-primary-50 dark:bg-primary-900/20 p-4 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Star className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          Total Matches
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {matchingResults.length}
                      </p>
                      <p className="text-xs text-success-600 dark:text-success-400 mt-1">
                        +23% from last month
                      </p>
                    </div>
                    <div className="bg-success-50 dark:bg-success-900/20 p-4 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <CheckCircle className="w-5 h-5 text-success-600 dark:text-success-400" />
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          Success Rate
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        87%
                      </p>
                      <p className="text-xs text-success-600 dark:text-success-400 mt-1">
                        +4% from last month
                      </p>
                    </div>
                    <div className="bg-warning-50 dark:bg-warning-900/20 p-4 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Clock className="w-5 h-5 text-warning-600 dark:text-warning-400" />
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          Avg. Match Time
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        2.4h
                      </p>
                      <p className="text-xs text-success-600 dark:text-success-400 mt-1">
                        -12% from last month
                      </p>
                    </div>
                    <div className="bg-accent-50 dark:bg-accent-900/20 p-4 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <TrendingUp className="w-5 h-5 text-accent-600 dark:text-accent-400" />
                        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                          Compatibility Avg
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {Math.round(
                          matchingResults.reduce(
                            (acc, match) => acc + match.compatibilityScore,
                            0
                          ) / matchingResults.length
                        )}
                        %
                      </p>
                      <p className="text-xs text-success-600 dark:text-success-400 mt-1">
                        +2% from last month
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Recent Matches */}
                  <div className="card">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Recent Matches ({matchingResults.length})
                      </h4>
                      <button className="text-primary-600 dark:text-primary-400 text-sm font-medium hover:underline">
                        View All
                      </button>
                    </div>
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {matchingResults.map((match, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                        >
                          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                            <Star className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-2">
                                <img
                                  src={match.existingUser.photo}
                                  alt={match.existingUser.name}
                                  className="w-8 h-8 rounded-full object-cover"
                                />
                                <span className="font-medium text-gray-900 dark:text-white">
                                  {match.existingUser.name}
                                </span>
                              </div>
                              <span className="text-gray-500 dark:text-gray-400">
                                →
                              </span>
                              <div className="flex items-center space-x-2">
                                <Home className="w-4 h-4 text-gray-500" />
                                <span className="font-medium text-gray-900 dark:text-white">
                                  {match.suggestedRoom.name}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-4 mt-2 text-sm">
                              <span className="text-gray-600 dark:text-gray-400">
                                Compatibility: {match.compatibilityScore}%
                              </span>
                              <span
                                className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                  match.matchLevel === "Perfect"
                                    ? "bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-200"
                                    : match.matchLevel === "Great"
                                    ? "bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200"
                                    : "bg-warning-100 text-warning-800 dark:bg-warning-900 dark:text-warning-200"
                                }`}
                              >
                                {match.matchLevel} Match
                              </span>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {Math.floor(Math.random() * 24)}h ago
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Match Quality Distribution */}
                  <div className="card">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Match Quality Distribution
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-4 h-4 bg-success-500 rounded"></div>
                          <span className="text-gray-900 dark:text-white">
                            Perfect Matches (90%+)
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-success-500 h-2 rounded-full"
                              style={{ width: "45%" }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-400 w-8">
                            45%
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-4 h-4 bg-primary-500 rounded"></div>
                          <span className="text-gray-900 dark:text-white">
                            Great Matches (80-89%)
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-primary-500 h-2 rounded-full"
                              style={{ width: "35%" }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-400 w-8">
                            35%
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-4 h-4 bg-warning-500 rounded"></div>
                          <span className="text-gray-900 dark:text-white">
                            Good Matches (70-79%)
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-warning-500 h-2 rounded-full"
                              style={{ width: "20%" }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 dark:text-gray-400 w-8">
                            20%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Top Matching Factors */}
                    <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                      <h5 className="font-semibold text-gray-900 dark:text-white mb-3">
                        Top Matching Factors
                      </h5>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">
                            Lifestyle Compatibility
                          </span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            92%
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">
                            Location Preference
                          </span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            87%
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">
                            Budget Range
                          </span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            84%
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">
                            Age Group
                          </span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            78%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
