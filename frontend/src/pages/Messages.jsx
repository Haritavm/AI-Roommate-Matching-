import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, Search, Plus } from "lucide-react";

const Messages = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Messages</h1>
          <p className="text-gray-600">
            Connect with landlords and potential roommates
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm p-12 text-center"
        >
          <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <MessageCircle className="w-10 h-10 text-purple-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            No messages yet
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Start conversations with property owners and potential roommates.
            Browse apartments and reach out to connect.
          </p>
          <div className="flex gap-3 justify-center">
            <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2">
              <Search className="w-5 h-5" />
              Find Apartments
            </button>
            <button className="px-6 py-3 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors flex items-center gap-2">
              <Plus className="w-5 h-5" />
              New Message
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Messages;
