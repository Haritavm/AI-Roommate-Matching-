import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  Star,
  MapPin,
  Heart,
  CheckCircle,
  ArrowRight,
  Camera,
  Home,
  User,
  Mic,
} from "lucide-react";
import { useMatching } from "../context/MatchingContext";

const MatchingResults = () => {
  const { currentUser, matchingResults } = useMatching();

  if (!currentUser || matchingResults.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <Users className="w-8 h-8 text-purple-600" />
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            No Results Found
          </h2>
          <p className="text-gray-600 mb-6">
            Complete the voice survey to find your perfect roommate match!
          </p>
          <Link to="/voice-survey" className="btn-primary">
            Start Voice Survey
          </Link>
        </div>
      </div>
    );
  }

  const topMatch = matchingResults[0];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Show current user info */}
        <div className="mb-6 text-right">
          <span className="inline-block bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300 px-4 py-2 rounded-full text-sm font-medium">
            Signed in as: {currentUser?.email}
          </span>
        </div>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Your Perfect Match Found! 🎉
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Based on your preferences, here's your ideal roommate
          </p>
        </motion.div>

        {/* Top Match Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Top Match
              </h2>
              <div className="flex items-center space-x-2">
                <Star className="w-6 h-6 text-accent-500" />
                <span className="text-lg font-semibold text-gray-900 dark:text-white">
                  {topMatch.compatibilityScore}% Match
                </span>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Roommate Profile */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img
                      src={topMatch.existingUser.photo}
                      alt={topMatch.existingUser.name}
                      className="w-20 h-20 rounded-full object-cover border-4 border-white dark:border-gray-700 shadow-lg"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {topMatch.existingUser.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {topMatch.existingUser.age} years •{" "}
                      {topMatch.existingUser.occupation}
                    </p>
                    <div className="flex items-center space-x-2 mt-2">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {topMatch.existingUser.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Lifestyle
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {topMatch.existingUser.lifestyle}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Sleep Habits
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {topMatch.existingUser.sleepHabits}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Cleanliness
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {topMatch.existingUser.cleanliness}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Social
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {topMatch.existingUser.socialBehavior}
                    </p>
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                    Room Preferences
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {topMatch.existingUser.roomPreferences}
                  </p>
                </div>
              </div>

              {/* Suggested Room */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 mb-4">
                  <Home className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Suggested Room
                  </h3>
                </div>

                <div className="room-card">
                  <div className="relative">
                    <img
                      src={topMatch.suggestedRoom.photos[0]}
                      alt={topMatch.suggestedRoom.name}
                      className="room-image"
                    />
                    <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 px-3 py-1 rounded-full text-sm font-semibold text-primary-600 dark:text-primary-400">
                      {topMatch.suggestedRoom.price}
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {topMatch.suggestedRoom.name}
                    </h4>
                    <div className="flex items-center space-x-2 mb-3">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {topMatch.suggestedRoom.location} • Floor{" "}
                        {topMatch.suggestedRoom.floor}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {topMatch.suggestedRoom.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {topMatch.suggestedRoom.amenities.map(
                        (amenity, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs rounded-full"
                          >
                            {amenity}
                          </span>
                        )
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-semibold">
                          {topMatch.suggestedRoom.occupancy}/
                          {topMatch.suggestedRoom.maxOccupancy}
                        </span>{" "}
                        occupants
                      </div>
                      <button className="btn-primary text-sm px-4 py-2">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Match Explanation */}
            <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg p-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                Why This Match Works
              </h4>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {topMatch.explanation}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Other Matches */}
        {matchingResults.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Other Great Matches
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchingResults.slice(1).map((match, index) => (
                <motion.div
                  key={match.existingUser.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="card p-6 hover:shadow-xl transition-all duration-200"
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={match.existingUser.photo}
                      alt={match.existingUser.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {match.existingUser.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {match.existingUser.age} •{" "}
                        {match.existingUser.occupation}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Lifestyle:
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {match.existingUser.lifestyle}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Cleanliness:
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {match.existingUser.cleanliness}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">
                        Social:
                      </span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {match.existingUser.socialBehavior}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className={`match-score ${match.matchLevel}`}>
                      {match.compatibilityScore}% Match
                    </div>
                    <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium">
                      View Details
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mt-12"
        >
          <Link to="/voice-survey" className="btn-primary">
            <Mic className="w-4 h-4 mr-2" />
            Take Survey Again
          </Link>
          <Link to="/dashboard" className="btn-secondary">
            <Home className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default MatchingResults;
