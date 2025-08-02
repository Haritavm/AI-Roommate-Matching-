import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Home,
  User,
  MessageCircle,
  Star,
  TrendingUp,
  MapPin,
  Calendar,
  Search,
  Filter,
  Bell,
  Settings,
  Eye,
  Plus,
  Bookmark,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useMatching } from "../context/MatchingContext";

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const { existingUsers, availableRooms, matchingResults } = useMatching();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "survey", label: "Voice Survey", icon: Star },
    { id: "matches", label: "My Matches", icon: Heart },
    { id: "browse", label: "Browse Apartments", icon: Search },
    { id: "favorites", label: "Favorites", icon: Bookmark },
    { id: "messages", label: "Messages", icon: MessageCircle },
    { id: "profile", label: "My Profile", icon: User },
  ];

  const stats = [
    {
      title: "My Matches",
      value: matchingResults.length,
      icon: Heart,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      change: "+3 new",
    },
    {
      title: "Saved Favorites",
      value: "12",
      icon: Bookmark,
      color: "text-pink-600",
      bgColor: "bg-pink-50",
      change: "+2 this week",
    },
    {
      title: "Messages",
      value: "8",
      icon: MessageCircle,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      change: "3 unread",
    },
    {
      title: "Profile Views",
      value: "24",
      icon: Eye,
      color: "text-green-600",
      bgColor: "bg-green-50",
      change: "+5 today",
    },
  ];

  const recentMatches = matchingResults.slice(0, 4);
  const featuredApartments = availableRooms.slice(0, 6);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="w-full flex items-center justify-between px-8 py-6 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-pink-500 text-2xl mr-1">❤️</span>
          <span className="font-bold text-2xl text-purple-700">
            VoiceHarmony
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
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-purple-700 font-medium">
              {user?.name || "User"}
            </span>
          </div>
          <button
            onClick={logout}
            className="px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
          >
            Logout
          </button>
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
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "dashboard" && (
              <div className="space-y-8">
                {/* Welcome Section */}
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    Welcome back, {user?.name || "User"}!
                  </h1>
                  <p className="text-gray-600">
                    Here's what's happening with your apartment search
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div
                            className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}
                          >
                            <Icon className={`w-6 h-6 ${stat.color}`} />
                          </div>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-gray-900 mb-1">
                            {stat.value}
                          </p>
                          <p className="text-sm font-medium text-gray-600 mb-1">
                            {stat.title}
                          </p>
                          <p className="text-xs text-green-600">
                            {stat.change}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Recent Matches */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Recent Matches
                    </h2>
                    <Link
                      to="#"
                      onClick={() => setActiveTab("matches")}
                      className="text-purple-600 hover:text-purple-700 font-medium"
                    >
                      View All
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {recentMatches.map((match, index) => (
                      <div
                        key={index}
                        className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-medium text-gray-900">
                            {match.suggestedRoom.name}
                          </h3>
                          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                            {match.compatibilityScore}% match
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                          <MapPin className="w-4 h-4" />
                          {match.suggestedRoom.location}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="font-medium">
                            ${match.suggestedRoom.price}/month
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Link
                    to="/voice-survey"
                    className="bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-xl p-6 hover:from-purple-600 hover:to-purple-800 transition-all transform hover:scale-105"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <Star className="w-5 h-5" />
                      </div>
                      <h3 className="font-semibold">Take Voice Survey</h3>
                    </div>
                    <p className="text-purple-100 text-sm">
                      Improve your matches with our AI-powered survey
                    </p>
                  </Link>

                  <button
                    onClick={() => setActiveTab("browse")}
                    className="bg-gradient-to-r from-pink-500 to-pink-700 text-white rounded-xl p-6 hover:from-pink-600 hover:to-pink-800 transition-all transform hover:scale-105"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <Search className="w-5 h-5" />
                      </div>
                      <h3 className="font-semibold">Browse Apartments</h3>
                    </div>
                    <p className="text-pink-100 text-sm">
                      Discover new apartments in your area
                    </p>
                  </button>

                  <button
                    onClick={() => setActiveTab("messages")}
                    className="bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-xl p-6 hover:from-blue-600 hover:to-blue-800 transition-all transform hover:scale-105"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <h3 className="font-semibold">Messages</h3>
                    </div>
                    <p className="text-blue-100 text-sm">
                      Connect with landlords and roommates
                    </p>
                  </button>
                </div>
              </div>
            )}

            {activeTab === "matches" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    My Matches
                  </h1>
                  <p className="text-gray-600">
                    Your personalized apartment and roommate matches
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {matchingResults.map((match, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                    >
                      <div className="h-48 bg-gradient-to-r from-purple-400 to-pink-400"></div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-semibold text-gray-900">
                            {match.suggestedRoom.name}
                          </h3>
                          <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                            {match.compatibilityScore}% match
                          </span>
                        </div>
                        <div className="space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {match.suggestedRoom.location}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">
                              ${match.suggestedRoom.price}/month
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <button className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                            View Details
                          </button>
                          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                            <Heart className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "survey" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    Voice Survey
                  </h1>
                  <p className="text-gray-600">
                    Complete our AI-powered survey to find your perfect roommate
                    match
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-8">
                  <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-8">
                      <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Star className="w-10 h-10 text-purple-600" />
                      </div>
                      <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                        Roommate Compatibility Survey
                      </h2>
                      <p className="text-gray-600">
                        Answer these questions to help us find your ideal living
                        companion
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Lifestyle Preference */}
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                          Lifestyle Preference
                        </h3>
                        <p className="text-gray-600 mb-4">
                          What's your daily routine like?
                        </p>
                        <div className="space-y-2">
                          {["Early Bird", "Night Owl", "Flexible"].map(
                            (option) => (
                              <label key={option} className="flex items-center">
                                <input
                                  type="radio"
                                  name="lifestyle"
                                  value={option}
                                  className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500"
                                />
                                <span className="ml-2 text-gray-700">
                                  {option}
                                </span>
                              </label>
                            )
                          )}
                        </div>
                      </div>

                      {/* Sleep Habits */}
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                          Sleep Schedule
                        </h3>
                        <p className="text-gray-600 mb-4">
                          What are your typical sleep hours?
                        </p>
                        <input
                          type="text"
                          placeholder="e.g., 10 PM to 6 AM"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>

                      {/* Cleanliness */}
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                          Cleanliness Level
                        </h3>
                        <p className="text-gray-600 mb-4">
                          How would you describe your cleanliness standards?
                        </p>
                        <div className="space-y-2">
                          {["Very Clean", "Clean", "Moderate", "Relaxed"].map(
                            (option) => (
                              <label key={option} className="flex items-center">
                                <input
                                  type="radio"
                                  name="cleanliness"
                                  value={option}
                                  className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500"
                                />
                                <span className="ml-2 text-gray-700">
                                  {option}
                                </span>
                              </label>
                            )
                          )}
                        </div>
                      </div>

                      {/* Social Behavior */}
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                          Social Behavior
                        </h3>
                        <p className="text-gray-600 mb-4">
                          How social are you at home?
                        </p>
                        <div className="space-y-2">
                          {["Very Social", "Moderate", "Quiet"].map(
                            (option) => (
                              <label key={option} className="flex items-center">
                                <input
                                  type="radio"
                                  name="socialBehavior"
                                  value={option}
                                  className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500"
                                />
                                <span className="ml-2 text-gray-700">
                                  {option}
                                </span>
                              </label>
                            )
                          )}
                        </div>
                      </div>

                      {/* Room Preference */}
                      <div className="bg-gray-50 rounded-lg p-6 md:col-span-2">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                          Room Preferences
                        </h3>
                        <p className="text-gray-600 mb-4">
                          Do you have any specific room preferences?
                        </p>
                        <div className="flex flex-wrap gap-4">
                          {["Near Window", "Quiet", "Any"].map((option) => (
                            <label key={option} className="flex items-center">
                              <input
                                type="radio"
                                name="roomPreference"
                                value={option}
                                className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500"
                              />
                              <span className="ml-2 text-gray-700">
                                {option}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center mt-8 space-x-4">
                      <button className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                        Save Preferences
                      </button>
                      <Link
                        to="/voice-survey"
                        className="px-8 py-3 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors"
                      >
                        Take Voice Survey
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "browse" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      Browse Apartments
                    </h1>
                    <p className="text-gray-600">
                      Discover your perfect living space
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="Search apartments..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                      <Filter className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredApartments.map((room, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                    >
                      <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-400"></div>
                      <div className="p-6">
                        <h3 className="font-semibold text-gray-900 mb-2">
                          {room.name}
                        </h3>
                        <div className="space-y-2 text-sm text-gray-600 mb-4">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {room.location}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">
                              ${room.price}/month
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                            View Details
                          </button>
                          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                            <Bookmark className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "favorites" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    My Favorites
                  </h1>
                  <p className="text-gray-600">
                    Apartments and rooms you've saved
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                  <Bookmark className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No favorites yet
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Start browsing apartments and save your favorites here
                  </p>
                  <button
                    onClick={() => setActiveTab("browse")}
                    className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Browse Apartments
                  </button>
                </div>
              </div>
            )}

            {activeTab === "messages" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    Messages
                  </h1>
                  <p className="text-gray-600">
                    Connect with landlords and potential roommates
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                  <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No messages yet
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Start conversations with property owners and roommates
                  </p>
                  <button
                    onClick={() => setActiveTab("browse")}
                    className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Find Apartments
                  </button>
                </div>
              </div>
            )}

            {activeTab === "profile" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    My Profile
                  </h1>
                  <p className="text-gray-600">
                    Manage your account and preferences
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center">
                      <User className="w-10 h-10 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        {user?.name || "User"}
                      </h2>
                      <p className="text-gray-600">
                        {user?.email || "user@example.com"}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-3">
                        Personal Information
                      </h3>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name
                          </label>
                          <input
                            type="text"
                            defaultValue={user?.name || ""}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                          </label>
                          <input
                            type="email"
                            defaultValue={user?.email || ""}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-3">
                        Preferences
                      </h3>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Budget Range
                          </label>
                          <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                            <option>$500 - $800</option>
                            <option>$800 - $1200</option>
                            <option>$1200 - $1800</option>
                            <option>$1800+</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Preferred Location
                          </label>
                          <input
                            type="text"
                            placeholder="Enter preferred area"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end mt-6 pt-6 border-t border-gray-200">
                    <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                      Save Changes
                    </button>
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

export default UserDashboard;
