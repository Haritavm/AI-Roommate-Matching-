import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Users,
  Mic,
  MicOff,
  Volume2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/Logo";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [voiceField, setVoiceField] = useState(""); // "email" or "password"
  const recognitionRef = useRef(null);

  const { login, error, clearError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/dashboard";

  useEffect(() => {
    clearError();
  }, [clearError]);

  useEffect(() => {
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
        processVoiceInput(transcript);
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
  }, []);

  // Cleanup speech recognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const processVoiceInput = (transcript) => {
    setIsProcessing(true);

    if (voiceField === "email") {
      // For email, we'll use common email patterns
      const emailMatch = transcript
        .toLowerCase()
        .match(/(\w+)\s*(at|@)\s*(\w+)\s*(dot|\.)\s*(\w+)/);
      if (emailMatch) {
        const email = `${emailMatch[1]}@${emailMatch[3]}.${emailMatch[5]}`;
        setFormData((prev) => ({ ...prev, email }));
      } else {
        // Try to match demo emails
        if (transcript.toLowerCase().includes("admin")) {
          setFormData((prev) => ({ ...prev, email: "admin@roommate.com" }));
        } else if (transcript.toLowerCase().includes("user")) {
          setFormData((prev) => ({ ...prev, email: "user@roommate.com" }));
        }
      }
    } else if (voiceField === "password") {
      // For password, we'll use common password patterns
      if (transcript.toLowerCase().includes("admin")) {
        setFormData((prev) => ({ ...prev, password: "admin123" }));
      } else if (transcript.toLowerCase().includes("user")) {
        setFormData((prev) => ({ ...prev, password: "user123" }));
      }
    }

    setIsProcessing(false);
    setVoiceField("");
  };

  const startListening = (field) => {
    setVoiceField(field);
    if (recognitionRef.current) {
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const result = await login(formData.email, formData.password);

    if (result.success) {
      // Check if user has completed questionnaire
      const questionnaireCompleted = localStorage.getItem(
        "questionnaireCompleted"
      );

      if (!questionnaireCompleted) {
        // Redirect to questionnaire first
        navigate("/post-login-questions", { replace: true });
      } else {
        // Redirect to original destination or role-appropriate dashboard
        const selectedRole =
          localStorage.getItem("selectedRole") || user?.role || "user";
        const destination = selectedRole === "admin" ? "/admin" : from;
        navigate(destination, { replace: true });
      }
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full space-y-8"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="flex justify-center mb-6"
            >
              <Logo size="large" showText={true} />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-bold text-gray-900 mb-2"
            >
              Welcome Back
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-gray-600"
            >
              Sign in to your account to continue
            </motion.p>
          </div>

          <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 space-y-6"
            onSubmit={handleSubmit}
          >
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field pl-10 pr-12"
                    placeholder="Enter your email"
                  />
                  <button
                    type="button"
                    onClick={() => startListening("email")}
                    disabled={isListening}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    <Mic
                      className={`h-4 w-4 ${
                        isListening && voiceField === "email"
                          ? "text-red-500"
                          : "text-gray-400"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="input-field pl-10 pr-20"
                    placeholder="Enter your password"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 space-x-1">
                    <button
                      type="button"
                      onClick={() => startListening("password")}
                      disabled={isListening}
                      className="flex items-center"
                    >
                      <Mic
                        className={`h-4 w-4 ${
                          isListening && voiceField === "password"
                            ? "text-red-500"
                            : "text-gray-400"
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5 text-gray-400" />
                      ) : (
                        <Eye className="h-5 w-5 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Voice Status Indicators */}
            {isListening && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-blue-50 border border-blue-200 rounded-lg"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-blue-700 font-medium">
                    {voiceField === "email"
                      ? "Listening for email... Say 'admin' or 'user'"
                      : "Listening for password... Say 'admin' or 'user'"}
                  </span>
                </div>
              </motion.div>
            )}

            {transcript && !isListening && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-green-50 border border-green-200 rounded-lg"
              >
                <div className="flex items-center space-x-2">
                  <Volume2 className="h-4 w-4 text-green-600" />
                  <span className="text-green-700 font-medium">
                    You said: "{transcript}"
                  </span>
                </div>
              </motion.div>
            )}

            {isProcessing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg"
              >
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600"></div>
                  <span className="text-yellow-700">
                    Processing your input...
                  </span>
                </div>
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg"
              >
                {error}
              </motion.div>
            )}

            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full flex items-center justify-center"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Signing in...
                  </div>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </button>
            </div>

            <div className="text-center space-y-2">
              <p className="text-sm text-gray-600">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-medium text-primary-600 hover:text-primary-500 transition-colors"
                >
                  Sign up here
                </Link>
              </p>
              <p className="text-sm text-gray-600">
                {/* Removed 'Go back to role selection' link as requested */}
              </p>
            </div>

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500 text-center mb-2">
                Demo Credentials:
              </p>
              <div className="text-xs text-gray-600 space-y-1">
                <p>
                  <strong>Admin:</strong> admin@roommate.com / admin123
                </p>
                <p>
                  <strong>User:</strong> user@roommate.com / user123
                </p>
              </div>
            </div>

            {/* Voice Instructions */}
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                <Mic className="h-4 w-4 mr-2 text-blue-600" />
                Voice Login Tips
              </h4>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>
                  • Click the microphone icon next to email/password fields
                </li>
                <li>• Say "admin" to fill admin@roommate.com / admin123</li>
                <li>• Say "user" to fill user@roommate.com / user123</li>
                <li>• Speak clearly for better recognition</li>
              </ul>
            </div>
          </motion.form>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
