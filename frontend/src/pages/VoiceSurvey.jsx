import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Volume2, CheckCircle, ArrowRight } from "lucide-react";
import { useMatching } from "../context/MatchingContext";
import { OmnidimVoiceAI } from "../utils/omnidimVoiceAI";
import { RoommateMatcher } from "../utils/matchingAlgorithm";

const VoiceSurvey = () => {
  const navigate = useNavigate();
  const { dispatch, existingUsers, availableRooms } = useMatching();
  const [voiceAI, setVoiceAI] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [responses, setResponses] = useState({});
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [userName, setUserName] = useState("");
  const [showNameInput, setShowNameInput] = useState(true);

  const voiceAIRef = useRef(null);

  useEffect(() => {
    // Initialize Voice AI
    const ai = new OmnidimVoiceAI();
    ai.init();
    setVoiceAI(ai);
    voiceAIRef.current = ai;

    return () => {
      if (voiceAIRef.current) {
        voiceAIRef.current.reset();
      }
    };
  }, []);

  const handleStartSurvey = () => {
    if (!userName.trim()) {
      alert("Please enter your name");
      return;
    }

    setShowNameInput(false);

    // Start the voice survey
    voiceAIRef.current.startSurvey(
      (data) => {
        if (data.type === "question") {
          setCurrentQuestion(data);
          setProgress((data.currentIndex / data.totalQuestions) * 100);
          setIsListening(true);
        } else if (data.type === "response") {
          setResponses((prev) => ({
            ...prev,
            [data.questionId]: data.response,
          }));
          setProgress((data.currentIndex / data.totalQuestions) * 100);
        }
      },
      (finalResponses) => {
        // Survey completed
        setIsComplete(true);
        setIsListening(false);

        // Create new user profile
        const newUser = {
          id: Date.now(),
          name: userName,
          age: 25, // Default age
          occupation: "Student", // Default occupation
          lifestyle: finalResponses.lifestyle || "Flexible",
          sleepHabits: finalResponses.sleepHabits || "11 PM - 7 AM",
          workHours: "Flexible", // Default
          cleanliness: finalResponses.cleanliness || "Moderate",
          socialBehavior: finalResponses.socialBehavior || "Moderate",
          roomPreference: finalResponses.roomPreference || "Any",
          floorPreference: "Any", // Default
          compatibilityScore: 0,
          assignedRoom: null,
        };

        // Find matches
        const matcher = new RoommateMatcher();
        const matches = matcher.findBestMatches(
          newUser,
          existingUsers,
          availableRooms
        );

        // Update context
        dispatch({ type: "SET_SURVEY_RESPONSES", payload: finalResponses });
        dispatch({ type: "SET_CURRENT_USER", payload: newUser });
        dispatch({ type: "SET_MATCHING_RESULTS", payload: matches });
        dispatch({ type: "ADD_NEW_USER", payload: newUser });

        // Navigate to results after a delay
        setTimeout(() => {
          navigate("/results");
        }, 3000);
      }
    );
  };

  const handleStopSurvey = () => {
    if (voiceAIRef.current) {
      voiceAIRef.current.stopListening();
      setIsListening(false);
    }
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return "bg-green-500";
    if (progress >= 60) return "bg-blue-500";
    if (progress >= 40) return "bg-yellow-500";
    return "bg-gray-300";
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Voice Survey
          </h1>
          <p className="text-lg text-gray-600">
            Answer a few questions using your voice to find your perfect
            roommate
          </p>
        </motion.div>

        {/* Name Input */}
        <AnimatePresence>
          {showNameInput && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="card max-w-md mx-auto mb-8"
            >
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Let's Get Started
              </h2>
              <p className="text-gray-600 mb-6">
                Please enter your name to begin the voice survey
              </p>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your name"
                className="input-field mb-4"
                onKeyPress={(e) => e.key === "Enter" && handleStartSurvey()}
              />
              <button
                onClick={handleStartSurvey}
                className="btn-primary w-full"
              >
                Start Voice Survey
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Survey Interface */}
        <AnimatePresence>
          {!showNameInput && !isComplete && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="card max-w-2xl mx-auto"
            >
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Progress: {Math.round(progress)}%
                  </span>
                  <span className="text-sm text-gray-500">
                    Question {currentQuestion?.currentIndex || 0} of{" "}
                    {currentQuestion?.totalQuestions || 5}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    className={`h-2 rounded-full ${getProgressColor(progress)}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Current Question */}
              {currentQuestion && (
                <motion.div
                  key={currentQuestion.currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="text-center mb-8"
                >
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">
                      {currentQuestion.question}
                    </h3>

                    {currentQuestion.options && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                        {currentQuestion.options.map((option, index) => (
                          <button
                            key={index}
                            onClick={() => {
                              // Simulate voice response
                              voiceAIRef.current?.processVoiceResponse(
                                option.toLowerCase()
                              );
                            }}
                            className="p-3 border border-gray-300 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Voice Controls */}
                  <div className="flex items-center justify-center space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={
                        isListening
                          ? handleStopSurvey
                          : () => voiceAIRef.current?.startListening()
                      }
                      className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                        isListening
                          ? "bg-red-500 hover:bg-red-600 text-white"
                          : "bg-primary-600 hover:bg-primary-700 text-white"
                      }`}
                    >
                      {isListening ? (
                        <>
                          <MicOff className="w-5 h-5" />
                          <span>Stop Listening</span>
                        </>
                      ) : (
                        <>
                          <Mic className="w-5 h-5" />
                          <span>Start Listening</span>
                        </>
                      )}
                    </motion.button>
                  </div>

                  {/* Voice Status */}
                  <motion.div
                    animate={isListening ? { scale: [1, 1.1, 1] } : {}}
                    transition={{
                      duration: 1,
                      repeat: isListening ? Infinity : 0,
                    }}
                    className={`mt-4 flex items-center justify-center space-x-2 ${
                      isListening ? "text-primary-600" : "text-gray-500"
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                    <span className="text-sm">
                      {isListening
                        ? "Listening... Speak now!"
                        : "Click to start listening"}
                    </span>
                  </motion.div>
                </motion.div>
              )}

              {/* Responses Summary */}
              {Object.keys(responses).length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-t pt-6"
                >
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">
                    Your Responses
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {Object.entries(responses).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-center space-x-2 p-2 bg-green-50 rounded-lg"
                      >
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-700">
                          {key.charAt(0).toUpperCase() + key.slice(1)}: {value}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Completion State */}
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card max-w-md mx-auto text-center"
            >
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                Survey Complete!
              </h2>
              <p className="text-gray-600 mb-6">
                Finding your perfect roommate match...
              </p>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full mx-auto"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default VoiceSurvey;
