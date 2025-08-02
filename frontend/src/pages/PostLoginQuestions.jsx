import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import {
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Mic,
  MicOff,
  Volume2,
} from "lucide-react";

const PostLoginQuestions = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selectedRole, setSelectedRole] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [voiceAnswer, setVoiceAnswer] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Get the selected role from localStorage
    const role = localStorage.getItem("selectedRole") || user?.role || "user";
    setSelectedRole(role);

    // Initialize speech recognition
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = "en-US";

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setTranscript("");
      };

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setTranscript(transcript);
        processVoiceAnswer(transcript);
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
        setTranscript("");
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, [user]);

  // Cleanup speech recognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  // Questions for regular users
  const userQuestions = [
    {
      id: "living_preference",
      question: "What's your preferred living arrangement?",
      type: "radio",
      options: [
        "Private room with shared bathroom",
        "Private room with private bathroom",
        "Shared room",
        "Studio apartment",
        "No preference",
      ],
    },
    {
      id: "budget_range",
      question: "What's your monthly budget range for rent?",
      type: "radio",
      options: [
        "$500 - $800",
        "$800 - $1200",
        "$1200 - $1500",
        "$1500 - $2000",
        "$2000+",
      ],
    },
    {
      id: "move_in_date",
      question: "When do you plan to move in?",
      type: "radio",
      options: [
        "Immediately",
        "Within 1 month",
        "Within 2-3 months",
        "Within 6 months",
        "Flexible",
      ],
    },
    {
      id: "lifestyle",
      question: "How would you describe your lifestyle?",
      type: "radio",
      options: [
        "Very quiet and studious",
        "Moderately social",
        "Very social and outgoing",
        "Night owl",
        "Early bird",
      ],
    },
    {
      id: "cleanliness",
      question: "How important is cleanliness to you?",
      type: "radio",
      options: [
        "Extremely important",
        "Very important",
        "Moderately important",
        "Somewhat important",
        "Not very important",
      ],
    },
  ];

  // Questions for admin users
  const adminQuestions = [
    {
      id: "property_type",
      question: "What type of property do you manage?",
      type: "radio",
      options: [
        "Apartment complex",
        "Student housing",
        "Shared houses",
        "Individual units",
        "Mixed properties",
      ],
    },
    {
      id: "management_style",
      question: "What's your preferred management approach?",
      type: "radio",
      options: [
        "Hands-on management",
        "Automated systems",
        "Third-party management",
        "Hybrid approach",
        "Minimal intervention",
      ],
    },
    {
      id: "tenant_screening",
      question: "How do you prefer to screen potential tenants?",
      type: "radio",
      options: [
        "Background checks",
        "Income verification",
        "Reference checks",
        "Credit checks",
        "All of the above",
      ],
    },
    {
      id: "communication_preference",
      question: "How do you prefer to communicate with tenants?",
      type: "radio",
      options: [
        "Email only",
        "Phone calls",
        "Text messages",
        "In-person meetings",
        "Multiple channels",
      ],
    },
    {
      id: "maintenance_priority",
      question: "What's your top priority for property maintenance?",
      type: "radio",
      options: [
        "Preventive maintenance",
        "Quick response to issues",
        "Cost-effective solutions",
        "Tenant satisfaction",
        "Property value preservation",
      ],
    },
  ];

  const questions = selectedRole === "admin" ? adminQuestions : userQuestions;

  const processVoiceAnswer = (transcript) => {
    setIsProcessing(true);
    const currentQuestion = questions[currentStep];
    const options = currentQuestion.options;

    // Convert transcript to lowercase for better matching
    const lowerTranscript = transcript.toLowerCase();

    // Find the best matching option
    let bestMatch = null;
    let bestScore = 0;

    options.forEach((option, index) => {
      const optionWords = option.toLowerCase().split(" ");
      let score = 0;

      optionWords.forEach((word) => {
        if (lowerTranscript.includes(word)) {
          score += 1;
        }
      });

      // Also check for partial matches
      if (lowerTranscript.includes(option.toLowerCase())) {
        score += 2;
      }

      if (score > bestScore) {
        bestScore = score;
        bestMatch = { option, index };
      }
    });

    // If we found a good match, select it
    if (bestMatch && bestScore > 0) {
      setVoiceAnswer(bestMatch.option);
      handleAnswer(currentQuestion.id, bestMatch.option);

      // Auto-advance after a short delay
      setTimeout(() => {
        if (currentStep < questions.length - 1) {
          setCurrentStep(currentStep + 1);
          setVoiceAnswer("");
        }
      }, 1500);
    } else {
      // If no good match, show the transcript for manual selection
      setVoiceAnswer(transcript);
    }

    setIsProcessing(false);
  };

  const startListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleAnswer = (questionId, answer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Save answers and redirect
      localStorage.setItem("userAnswers", JSON.stringify(answers));
      localStorage.setItem("questionnaireCompleted", "true");

      // Redirect based on role
      if (selectedRole === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    // Skip questionnaire and redirect
    localStorage.setItem("questionnaireCompleted", "true");
    if (selectedRole === "admin") {
      navigate("/admin");
    } else {
      navigate("/dashboard");
    }
  };

  const currentQuestion = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  if (!selectedRole) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold text-gray-900 mb-2"
          >
            Welcome, {user?.name || "User"}!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-600"
          >
            Let's personalize your experience with a few quick questions
          </motion.p>
        </div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">
              Question {currentStep + 1} of {questions.length}
            </span>
            <span className="text-sm text-gray-600">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Question Card */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {currentQuestion.question}
            </h2>

            {/* Voice Control Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={isListening ? stopListening : startListening}
              disabled={!recognitionRef.current}
              className={`p-3 rounded-full transition-all duration-200 ${
                isListening
                  ? "bg-red-500 text-white animate-pulse"
                  : "bg-primary-100 text-primary-600 hover:bg-primary-200"
              } ${
                !recognitionRef.current ? "opacity-50 cursor-not-allowed" : ""
              }`}
              title={isListening ? "Stop listening" : "Answer with voice"}
            >
              {isListening ? (
                <MicOff className="h-5 w-5" />
              ) : (
                <Mic className="h-5 w-5" />
              )}
            </motion.button>
          </div>

          {/* Voice Status */}
          {isListening && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg"
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-blue-700 font-medium">
                  Listening... Speak now!
                </span>
              </div>
            </motion.div>
          )}

          {/* Voice Answer Display */}
          {voiceAnswer && !isListening && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg"
            >
              <div className="flex items-center space-x-2">
                <Volume2 className="h-4 w-4 text-green-600" />
                <span className="text-green-700 font-medium">
                  You said: "{voiceAnswer}"
                </span>
              </div>
            </motion.div>
          )}

          {/* Processing Indicator */}
          {isProcessing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
            >
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600"></div>
                <span className="text-yellow-700">
                  Processing your answer...
                </span>
              </div>
            </motion.div>
          )}

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(currentQuestion.id, option)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                  answers[currentQuestion.id] === option
                    ? "border-primary-500 bg-primary-50 text-primary-700"
                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{option}</span>
                  {answers[currentQuestion.id] === option && (
                    <CheckCircle className="h-5 w-5 text-primary-500" />
                  )}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Voice Instructions */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2 flex items-center">
              <Mic className="h-4 w-4 mr-2 text-gray-600" />
              Voice Answer Tips
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Click the microphone button to start voice input</li>
              <li>• Speak clearly and mention key words from the options</li>
              <li>
                • You can say "private room" instead of "Private room with
                shared bathroom"
              </li>
              <li>
                • The system will automatically match your speech to the best
                option
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Navigation Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex justify-between items-center"
        >
          <button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
              currentStep === 0
                ? "text-gray-400 cursor-not-allowed"
                : "text-gray-600 hover:text-gray-800 hover:bg-gray-100"
            }`}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </button>

          <div className="flex space-x-3">
            <button
              onClick={handleSkip}
              className="px-6 py-3 text-gray-600 hover:text-gray-800 font-medium transition-colors"
            >
              Skip for now
            </button>
            <button
              onClick={handleNext}
              disabled={!answers[currentQuestion.id]}
              className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                answers[currentQuestion.id]
                  ? "bg-primary-600 text-white hover:bg-primary-700"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {currentStep === questions.length - 1 ? "Complete" : "Next"}
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PostLoginQuestions;
