import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mic, Send } from "lucide-react";
import { useMatching } from "../context/MatchingContext";

const questions = [
  "What is your preferred location?",
  "What is your budget range for rent?",
  "How many bedrooms do you prefer?",
  "What amenities are most important to you?",
  "What is your work or study schedule?",
  "How important is cleanliness to you?",
  "Do you have any pets?",
  "Describe your ideal roommate.",
];

const PostSignupQuestions = () => {
  const [answers, setAnswers] = useState(Array(questions.length).fill(""));
  const [current, setCurrent] = useState(0);
  const [voiceActive, setVoiceActive] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const navigate = useNavigate();
  const { dispatch } = useMatching();

  // Voice recognition setup
  let recognition;
  if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";
  }

  const handleVoice = () => {
    if (!recognition) return;
    setVoiceActive(true);
    recognition.start();
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      handleAnswer(transcript);
      setVoiceActive(false);
    };
    recognition.onerror = () => setVoiceActive(false);
    recognition.onend = () => setVoiceActive(false);
  };

  const handleAnswer = (answer) => {
    const newAnswers = [...answers];
    newAnswers[current] = answer;
    setAnswers(newAnswers);
    setChatHistory((prev) => [...prev, { sender: "user", text: answer }]);
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      // Save answers and trigger matching
      dispatch({ type: "SET_SURVEY_RESPONSES", payload: newAnswers });
      dispatch({ type: "SET_SURVEY_COMPLETE", payload: true });

      // Fallback matching algorithm: just match to all users with a random score
      const { existingUsers } = useMatching();
      const results = existingUsers.map((user) => ({
        existingUser: user,
        compatibilityScore: Math.floor(Math.random() * 21) + 80, // 80-100%
        matchLevel: "High",
      }));
      dispatch({ type: "SET_MATCHING_RESULTS", payload: results });

      navigate("/matching-results");
    }
  };

  // Simulate AI chat reply
  const handleChat = (input) => {
    setChatHistory((prev) => [
      ...prev,
      { sender: "user", text: input },
      { sender: "ai", text: `Thanks for sharing! (${questions[current]})` },
    ]);
    handleAnswer(input);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-secondary-50 py-12 px-4">
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold text-purple-700 mb-6 text-center">
          Tell us about yourself
        </h2>
        <div className="mb-6">
          <div className="mb-2 text-lg font-semibold text-purple-900">
            {questions[current]}
          </div>
          {/* Text input */}
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              className="input-field flex-1"
              value={answers[current]}
              onChange={(e) => {
                const newAnswers = [...answers];
                newAnswers[current] = e.target.value;
                setAnswers(newAnswers);
              }}
              placeholder="Type your answer..."
            />
            <button
              className="btn-primary"
              onClick={() => handleAnswer(answers[current])}
              disabled={!answers[current]}
            >
              Next
            </button>
            <button
              className={`btn-secondary flex items-center ${
                voiceActive ? "animate-pulse" : ""
              }`}
              onClick={handleVoice}
              type="button"
              title="Answer by voice"
            >
              <Mic className="w-5 h-5" />
            </button>
          </div>
          {/* AI Chat style */}
          <div className="mt-4 bg-secondary-50 rounded-lg p-4 max-h-40 overflow-y-auto">
            {chatHistory.map((msg, idx) => (
              <div
                key={idx}
                className={`mb-2 text-sm ${
                  msg.sender === "user"
                    ? "text-purple-900 text-right"
                    : "text-secondary-700 text-left"
                }`}
              >
                <span className="font-semibold">
                  {msg.sender === "user" ? "You" : "Ara"}:
                </span>{" "}
                {msg.text}
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-2">
            <input
              type="text"
              className="input-field flex-1"
              placeholder="Chat with Ara..."
              onKeyDown={(e) => {
                if (e.key === "Enter" && e.target.value) {
                  handleChat(e.target.value);
                  e.target.value = "";
                }
              }}
            />
            <button
              className="btn-primary flex items-center"
              onClick={(e) => {
                const input = e.target.previousSibling.value;
                if (input) {
                  handleChat(input);
                  e.target.previousSibling.value = "";
                }
              }}
              type="button"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="text-xs text-gray-500 text-center mt-4">
          You can answer by typing, voice, or chat. All answers help us match
          you better!
        </div>
      </div>
    </div>
  );
};

export default PostSignupQuestions;
