

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageCircle, X, Minimize2, Maximize2, Zap, Settings, Play } from "lucide-react";

const ChatBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showOmniPanel, setShowOmniPanel] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI assistant with Omni.io integration. I can help you with roommate matching and trigger automated workflows. How can I assist you today?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [omniWorkflows, setOmniWorkflows] = useState([
    {
      id: "wf1",
      name: "Roommate Preference Analysis",
      description: "Analyze user preferences and generate compatibility scores",
      status: "ready",
      icon: "🏠"
    },
    {
      id: "wf2", 
      name: "Background Check Automation",
      description: "Automated background verification workflow",
      status: "ready",
      icon: "🔍"
    },
    {
      id: "wf3",
      name: "Lease Document Generator",
      description: "Generate customized lease agreements",
      status: "ready", 
      icon: "📄"
    },
    {
      id: "wf4",
      name: "Communication Scheduler",
      description: "Schedule follow-up messages and reminders",
      status: "ready",
      icon: "📅"
    }
  ]);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const executeOmniWorkflow = async (workflow) => {
    // Update workflow status
    setOmniWorkflows(prev => 
      prev.map(wf => 
        wf.id === workflow.id 
          ? { ...wf, status: "running" }
          : wf
      )
    );

    // Add system message about workflow execution
    const workflowMessage = {
      id: Date.now(),
      text: `🤖 Executing Omni.io workflow: "${workflow.name}"`,
      sender: "system",
      timestamp: new Date(),
      workflowId: workflow.id
    };

    setMessages(prev => [...prev, workflowMessage]);

    // Simulate workflow execution
    setTimeout(() => {
      setOmniWorkflows(prev => 
        prev.map(wf => 
          wf.id === workflow.id 
            ? { ...wf, status: "completed" }
            : wf
        )
      );

      const resultMessage = {
        id: Date.now() + 1,
        text: `✅ Workflow "${workflow.name}" completed successfully! Results have been processed and are ready for review.`,
        sender: "system",
        timestamp: new Date(),
        workflowResult: true
      };

      setMessages(prev => [...prev, resultMessage]);

      // Reset status after a delay
      setTimeout(() => {
        setOmniWorkflows(prev => 
          prev.map(wf => 
            wf.id === workflow.id 
              ? { ...wf, status: "ready" }
              : wf
          )
        );
      }, 3000);
    }, 2000 + Math.random() * 3000);
  };

  const detectOmniCommand = (message) => {
    const lowerMessage = message.toLowerCase();
    if (lowerMessage.includes("run workflow") || lowerMessage.includes("execute") || lowerMessage.includes("omni")) {
      return true;
    }
    return false;
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentMessage = inputMessage;
    setInputMessage("");
    setIsTyping(true);

    // Check if message contains Omni.io commands
    const isOmniCommand = detectOmniCommand(currentMessage);

    // Simulate AI response
    setTimeout(() => {
      let aiResponses;
      
      if (isOmniCommand) {
        aiResponses = [
          "I can help you with Omni.io workflows! Would you like me to show you available automations?",
          "Great! I can trigger various Omni.io workflows for you. Check the ⚡ button to see available options.",
          "I've detected you want to use automation. Let me show you the available Omni.io workflows.",
          "Perfect! I can execute Omni.io workflows to streamline your roommate matching process."
        ];
      } else {
        aiResponses = [
          "I understand! Let me help you find the perfect roommate match.",
          "That's a great question! Based on your preferences, I can suggest some compatible roommates.",
          "I'm processing your request. I can also trigger automated workflows if needed.",
          "Thanks for sharing that information! Would you like me to run any automation workflows?",
          "I can see you're looking for someone with similar lifestyle preferences. Let me find some options.",
          "That's an important consideration for roommate compatibility. I'll factor that into your matches.",
          "Great! I've updated your profile with that information. Your matches will be more accurate now.",
          "I'm here to help you throughout your roommate matching journey. What else would you like to know?",
        ];
      }

      const randomResponse =
        aiResponses[Math.floor(Math.random() * aiResponses.length)];

      const aiMessage = {
        id: Date.now() + 1,
        text: randomResponse,
        sender: "ai",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);

      // Auto-show omni panel if command detected
      if (isOmniCommand) {
        setTimeout(() => setShowOmniPanel(true), 500);
      }
    }, 1000 + Math.random() * 2000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getWorkflowStatusColor = (status) => {
    switch (status) {
      case "running": return "text-yellow-600 bg-yellow-100";
      case "completed": return "text-green-600 bg-green-100";
      default: return "text-blue-600 bg-blue-100";
    }
  };

  const getWorkflowStatusText = (status) => {
    switch (status) {
      case "running": return "Running...";
      case "completed": return "Completed";
      default: return "Ready";
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-secondary-600 hover:bg-secondary-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle className="h-6 w-6" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-24 right-6 z-40 w-96 h-[500px] bg-white border border-gray-200 rounded-xl shadow-2xl flex flex-col"
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white rounded-t-xl">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <h3 className="font-semibold">AI Assistant</h3>
                <div className="flex items-center space-x-1 text-xs bg-white/20 px-2 py-1 rounded">
                  <Zap className="h-3 w-3" />
                  <span>Omni.io</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowOmniPanel(!showOmniPanel)}
                  className={`p-1 hover:bg-white/20 rounded transition-colors ${
                    showOmniPanel ? 'bg-white/20' : ''
                  }`}
                  title="Omni.io Workflows"
                >
                  <Zap className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1 hover:bg-white/20 rounded transition-colors"
                >
                  {isMinimized ? (
                    <Maximize2 className="h-4 w-4" />
                  ) : (
                    <Minimize2 className="h-4 w-4" />
                  )}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white/20 rounded transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Omni.io Workflows Panel */}
            <AnimatePresence>
              {showOmniPanel && !isMinimized && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-b border-gray-200 bg-gray-50 overflow-hidden"
                >
                  <div className="p-3">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-semibold text-gray-700 flex items-center">
                        <Zap className="h-4 w-4 mr-1 text-yellow-500" />
                        Omni.io Workflows
                      </h4>
                      <button
                        onClick={() => setShowOmniPanel(false)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {omniWorkflows.map((workflow) => (
                        <div
                          key={workflow.id}
                          className="flex items-center justify-between p-2 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-all"
                        >
                          <div className="flex items-center space-x-2 flex-1 min-w-0">
                            <span className="text-lg">{workflow.icon}</span>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-gray-900 truncate">
                                {workflow.name}
                              </p>
                              <p className="text-xs text-gray-500 truncate">
                                {workflow.description}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 ml-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${getWorkflowStatusColor(workflow.status)}`}>
                              {getWorkflowStatusText(workflow.status)}
                            </span>
                            <button
                              onClick={() => executeOmniWorkflow(workflow)}
                              disabled={workflow.status === "running"}
                              className="p-1 text-secondary-600 hover:text-secondary-700 disabled:text-gray-400 disabled:cursor-not-allowed"
                              title="Execute workflow"
                            >
                              <Play className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Chat Messages */}
            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  <AnimatePresence>
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${
                          message.sender === "user"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.sender === "user"
                              ? "bg-secondary-600 text-white rounded-br-none"
                              : message.sender === "system"
                              ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-bl-none border border-purple-200"
                              : "bg-gray-100 text-gray-900 rounded-bl-none"
                          }`}
                        >
                          <p className="text-sm">{message.text}</p>
                          <div className="flex items-center justify-between mt-1">
                            <p
                              className={`text-xs ${
                                message.sender === "user"
                                  ? "text-secondary-100"
                                  : message.sender === "system"
                                  ? "text-purple-100"
                                  : "text-gray-500"
                              }`}
                            >
                              {formatTime(message.timestamp)}
                            </p>
                            {message.sender === "system" && (
                              <div className="flex items-center ml-2">
                                <Zap className="h-3 w-3 text-yellow-300" />
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="bg-gray-100 text-gray-900 rounded-lg rounded-bl-none px-4 py-2">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Chat Input */}
                <div className="p-4 border-t border-gray-200">
                  <div className="flex space-x-2">
                    <input
                      ref={inputRef}
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Type your message or 'run workflow'..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary-500 focus:border-transparent transition-all duration-200"
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim()}
                      className="px-4 py-2 bg-secondary-600 hover:bg-secondary-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-all duration-200 transform hover:scale-105 disabled:transform-none"
                    >
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Try: "run workflow", "execute background check", or click ⚡ for automations
                  </p>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBox;