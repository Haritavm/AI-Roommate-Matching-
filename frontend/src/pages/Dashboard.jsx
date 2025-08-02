import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  Users,
  BarChart3,
  Home,
  User,
  Search,
  Heart,
  Star,
  TrendingUp,
  MessageCircle,
  MapPin,
  Calendar,
  Settings,
  Brain,
  CheckCircle,
  Building,
  UserPlus,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useMatching } from "../context/MatchingContext";

const Dashboard = () => {
  // Logout handler
  const { logout } = useAuth();
  const handleLogout = () => {
    logout();
  };
  const { user } = useAuth();
  const { existingUsers, availableRooms, matchingResults } = useMatching();
  const [showOptionSelection, setShowOptionSelection] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [userType, setUserType] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [userAnswers, setUserAnswers] = useState(null);

  // Onboarding questions based on user type
  const onboardingQuestions = {
    apartment: [
      {
        question: "What's your preferred location?",
        options: [
          "Downtown/City Center",
          "Suburban Area",
          "University District",
          "Anywhere convenient",
        ],
      },
      {
        question: "What's your budget range for rent?",
        options: ["$500-800", "$800-1200", "$1200-1800", "$1800+"],
      },
      {
        question: "How many bedrooms do you prefer?",
        options: ["Studio", "1 Bedroom", "2 Bedrooms", "3+ Bedrooms"],
      },
      {
        question: "What amenities are most important to you?",
        options: [
          "WiFi & Kitchen",
          "Parking & Gym",
          "Balcony & Garden",
          "All amenities",
        ],
      },
      {
        question: "When do you need to move in?",
        options: [
          "Immediately",
          "Within 1 month",
          "Within 3 months",
          "Flexible",
        ],
      },
    ],
    roommate: [
      {
        question: "What's your preferred living style?",
        options: [
          "Quiet and peaceful",
          "Social and active",
          "Balanced",
          "Don't mind",
        ],
      },
      {
        question: "How important is cleanliness to you?",
        options: [
          "Very important",
          "Somewhat important",
          "Not very important",
          "Don't care",
        ],
      },
      {
        question: "Do you have any pets?",
        options: [
          "Yes, I have pets",
          "No pets",
          "Planning to get pets",
          "Don't mind pets",
        ],
      },
      {
        question: "What's your work schedule?",
        options: [
          "9-5 regular hours",
          "Flexible/remote",
          "Night shifts",
          "Student schedule",
        ],
      },
      {
        question: "How do you prefer to handle shared expenses?",
        options: [
          "Split everything 50/50",
          "Pay for what I use",
          "Flexible arrangement",
          "Don't mind",
        ],
      },
    ],
  };

  // Check if user needs onboarding
  useEffect(() => {
    const hasCompletedOnboarding = localStorage.getItem("onboardingCompleted");
    const hasSelectedType = localStorage.getItem("userType");

    if (!hasCompletedOnboarding) {
      if (!hasSelectedType) {
        setShowOptionSelection(true);
      } else {
        setUserType(hasSelectedType);
        setShowOnboarding(true);
      }
    }
  }, []);

  const handleTypeSelection = (type) => {
    setUserType(type);
    localStorage.setItem("userType", type);
    setShowOptionSelection(false);
    setShowOnboarding(true);
  };

  const handleOnboardingAnswer = (answer) => {
    // Store answer (in real app, send to backend)
    console.log(`${userType} Question ${onboardingStep + 1}:`, answer);

    if (onboardingStep < onboardingQuestions[userType].length - 1) {
      setOnboardingStep(onboardingStep + 1);
    } else {
      // Complete onboarding
      localStorage.setItem("onboardingCompleted", "true");
      setShowOnboarding(false);
    }
  };

  const stats = [
    {
      title: "Total Users",
      value: existingUsers.length,
      icon: Users,
      color: "text-secondary-600",
      bgColor: "bg-secondary-50",
    },
    {
      title: "Available Rooms",
      value: availableRooms.filter((room) => room.occupancy < room.capacity)
        .length,
      icon: Home,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Your Matches",
      value: matchingResults.length,
      icon: Heart,
      color: "text-primary-600",
      bgColor: "bg-primary-50",
    },
    {
      title: "Success Rate",
      value: "95%",
      icon: TrendingUp,
      color: "text-secondary-600",
      bgColor: "bg-secondary-50",
    },
  ];

  const quickActions = [
    {
      title: "Voice Survey",
      description:
        "Take our AI-powered voice survey to find your perfect match",
      icon: Mic,
      link: "/voice-survey",
      color: "from-secondary-500 to-secondary-700",
    },
    {
      title: "View Results",
      description: "See your compatibility matches and suggestions",
      icon: BarChart3,
      link: "/results",
      color: "from-green-500 to-green-700",
    },
    {
      title: "Browse Rooms",
      description: "Explore available rooms and find your perfect space",
      icon: Home,
      link: "/rooms",
      color: "from-blue-500 to-blue-700",
    },
    {
      title: "Chat",
      description: "Connect with potential roommates and landlords",
      icon: MessageCircle,
      link: "/chat",
      color: "from-purple-500 to-purple-700",
    },
  ];

  const userMatches = matchingResults.slice(0, 5);
  const recentUsers = existingUsers.slice(0, 6);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Professional Header, left-aligned */}
      <header className="w-full flex items-center px-8 py-6 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-pink-500 text-2xl mr-1">&#10084;&#65039;</span>
          <span className="font-bold text-2xl text-purple-700">
            VoiceHarmony
          </span>
        </div>
        <nav className="ml-10 flex gap-6">
          <Link
            to="/"
            className="text-purple-700 font-medium hover:text-purple-900"
          >
            Home
          </Link>
          <Link
            to="/dashboard"
            className="text-purple-700 font-medium hover:text-purple-900"
          >
            Dashboard
          </Link>
          <Link
            to="/my-matches"
            className="text-purple-700 font-medium hover:text-purple-900"
          >
            My Matches
          </Link>
          <Link
            to="/browse-apartments"
            className="text-purple-700 font-medium hover:text-purple-900"
          >
            Browse Apartments
          </Link>
          <Link
            to="/favorites"
            className="text-purple-700 font-medium hover:text-purple-900"
          >
            Favorites
          </Link>
          <Link
            to="/messages"
            className="text-purple-700 font-medium hover:text-purple-900"
          >
            Messages
          </Link>
          <Link
            to="/profile"
            className="text-purple-700 font-medium hover:text-purple-900"
          >
            My Profile
          </Link>
        </nav>
      </header>
      <main className="flex-1 w-full px-4 md:px-8 py-8">
        {/* Move RoomMatch welcome section down for better layout */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="bg-white rounded-xl shadow p-8 flex flex-col items-center">
            <Brain className="w-12 h-12 text-secondary-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome to RoomMatch!
            </h2>
            <p className="text-gray-600 text-center mb-4">
              What are you looking for today?
            </p>
            <div className="flex flex-col md:flex-row gap-4 w-full justify-center">
              <button
                onClick={() => handleTypeSelection("apartment")}
                className="flex-1 p-6 border-2 border-gray-200 rounded-lg hover:border-secondary-300 hover:bg-secondary-50 transition-colors text-left flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                  <Building className="w-6 h-6 text-secondary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Looking for Apartment
                  </h3>
                  <p className="text-sm text-gray-600">
                    Find available rooms and apartments
                  </p>
                </div>
              </button>
              <button
                onClick={() => handleTypeSelection("roommate")}
                className="flex-1 p-6 border-2 border-gray-200 rounded-lg hover:border-secondary-300 hover:bg-secondary-50 transition-colors text-left flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                  <UserPlus className="w-6 h-6 text-secondary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Looking for Roommate
                  </h3>
                  <p className="text-sm text-gray-600">
                    Find compatible roommates to live with
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
        {/* Rest of dashboard content below */}
        <div className="space-y-6">
          {/* ...existing code for onboarding modal, stats, quick actions, etc... */}

          {/* Onboarding Modal */}
          <AnimatePresence>
            {showOnboarding && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full"
                >
                  <div className="text-center mb-6">
                    <Brain className="w-12 h-12 text-secondary-600 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      {userType === "apartment"
                        ? "Find Your Perfect Apartment"
                        : "Find Your Perfect Roommate"}
                    </h2>
                    <p className="text-gray-600">
                      Let's get to know you better to find your perfect match
                    </p>
                  </div>

                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-sm text-gray-500">
                        Question {onboardingStep + 1} of{" "}
                        {onboardingQuestions[userType].length}
                      </span>
                      <div className="flex space-x-1">
                        {onboardingQuestions[userType].map((_, index) => (
                          <div
                            key={index}
                            className={`w-2 h-2 rounded-full ${
                              index <= onboardingStep
                                ? "bg-secondary-600"
                                : "bg-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      {onboardingQuestions[userType][onboardingStep].question}
                    </h3>

                    <div className="space-y-3">
                      {onboardingQuestions[userType][
                        onboardingStep
                      ].options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => handleOnboardingAnswer(option)}
                          className="w-full p-3 text-left border border-gray-200 rounded-lg hover:border-secondary-300 hover:bg-secondary-50 transition-colors"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, {user?.name}! 👋
              </h1>
              <p className="text-gray-600">
                {userType === "apartment"
                  ? "Ready to find your perfect apartment? Start with our AI-powered voice survey."
                  : "Ready to find your perfect roommate? Start with our AI-powered voice survey."}
              </p>
            </div>

            {/* Enhanced Search Bar */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={
                  userType === "apartment"
                    ? "Search apartments, rooms, or locations..."
                    : "Search users, roommates, or matches..."
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 border border-gray-200"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* OmnidimAI Integration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-r from-secondary-600 to-secondary-700 rounded-xl p-6 text-white"
          >
            <div className="flex items-center gap-4 mb-4">
              <Brain className="w-8 h-8" />
              <div>
                <h3 className="text-xl font-bold">OmnidimAI Assistant</h3>
                <p className="text-secondary-100">
                  {userType === "apartment"
                    ? "Your AI-powered apartment finding companion"
                    : "Your AI-powered roommate matching companion"}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-semibold mb-2">Voice Analysis</h4>
                <p className="text-sm text-secondary-100">
                  {userType === "apartment"
                    ? "Advanced voice pattern recognition for better apartment matches"
                    : "Advanced voice pattern recognition for better roommate matches"}
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-semibold mb-2">Smart Matching</h4>
                <p className="text-sm text-secondary-100">
                  {userType === "apartment"
                    ? "AI-powered apartment compatibility scoring"
                    : "AI-powered roommate compatibility scoring"}
                </p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <h4 className="font-semibold mb-2">24/7 Support</h4>
                <p className="text-sm text-secondary-100">
                  Always available to help with your search
                </p>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Quick Actions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickActions.map((action, index) => (
                <motion.div
                  key={action.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="group"
                >
                  <Link
                    to={action.link}
                    className="block bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-200"
                  >
                    <div className="flex items-start space-x-4">
                      <div
                        className={`p-3 rounded-lg bg-gradient-to-r ${action.color}`}
                      >
                        <action.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-900 group-hover:text-secondary-600 transition-colors">
                          {action.title}
                        </h4>
                        <p className="text-gray-600 mt-1 text-sm">
                          {action.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* User Details and Matches */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* User Details */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-200"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-secondary-600" />
                Your Profile
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-secondary-500 to-secondary-700 rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {user?.name}
                    </h4>
                    <p className="text-gray-600 capitalize">{user?.role}</p>
                    <p className="text-sm text-gray-500">
                      Looking for:{" "}
                      {userType === "apartment" ? "Apartment" : "Roommate"}
                    </p>
                    <p className="text-sm text-gray-500">
                      Member since {new Date().getFullYear()}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-sm text-gray-600">Total Matches</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {matchingResults.length}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Profile Complete</p>
                    <p className="text-lg font-semibold text-gray-900">85%</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Your Matches */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-200"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Heart className="w-5 h-5 text-secondary-600" />
                {userType === "apartment"
                  ? "Your Apartment Matches"
                  : "Your Roommate Matches"}
              </h3>
              {userMatches.length > 0 ? (
                <div className="space-y-4">
                  {userMatches.map((match, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="w-10 h-10 bg-gradient-to-r from-secondary-500 to-secondary-700 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">
                          {match.matchedUser?.name || "Unknown User"}
                        </p>
                        <p className="text-sm text-gray-600">
                          Compatibility: {match.compatibilityScore}%
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-medium text-gray-900">
                          {match.matchLevel}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Heart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">
                    {userType === "apartment"
                      ? "No apartment matches yet. Start your voice survey!"
                      : "No roommate matches yet. Start your voice survey!"}
                  </p>
                </div>
              )}
            </motion.div>
          </div>

          {/* Recent Users */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-6 border border-gray-200"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-secondary-600" />
              Recent Users
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {recentUsers.map((user, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-secondary-500 to-secondary-700 rounded-full flex items-center justify-center mx-auto mb-2">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {user.name}
                  </p>
                  <p className="text-xs text-gray-500 capitalize">
                    {user.role}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
