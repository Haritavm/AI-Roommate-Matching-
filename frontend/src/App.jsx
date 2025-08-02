import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";
import { AuthProvider } from "./context/AuthContext";
import { MatchingProvider } from "./context/MatchingContext";
import ProtectedRoute from "./components/ProtectedRoute";
// import Header from "./components/Header";
import Layout from "./components/Layout";
import ChatBox from "./components/ChatBox";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
// import RoleSelection from "./pages/RoleSelection";
import PostLoginQuestions from "./pages/PostLoginQuestions";
import PostSignupQuestions from "./pages/PostSignupQuestions";
import Dashboard from "./pages/Dashboard";
import UserDashboard from "./pages/UserDashboard";
import VoiceSurvey from "./pages/VoiceSurvey";
import MatchingResults from "./pages/MatchingResults";
import AdminDashboard from "./pages/AdminDashboard";
import Rooms from "./pages/Rooms";
import AddRoom from "./pages/AddRoom";
import Chat from "./pages/Chat";
import MyMatches from "./pages/MyMatches";
import BrowseApartments from "./pages/BrowseApartments";
import Favorites from "./pages/Favorites";
import Messages from "./pages/Messages";
import MyProfile from "./pages/MyProfile";
import Footer from "./components/Footer"; // Import the new Footer component

function App() {
  return (
    <AuthProvider>
      <MatchingProvider>
        <Router>
          <div className="min-h-screen flex flex-col">
            {/* <Header /> */}
            <motion.main
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex-grow" // This class makes the main content take up available space
            >
              <Routes>
                {/* Public routes with original layout */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                  path="/post-signup-questions"
                  element={<PostSignupQuestions />}
                />
                {/* Removed choose your role route */}

                {/* Authenticated routes with new Layout */}
                <Route
                  path="/post-login-questions"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <PostLoginQuestions />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <UserDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/old-dashboard"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <Dashboard />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/voice-survey"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <VoiceSurvey />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/results"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <MatchingResults />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/rooms"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <Rooms />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/rooms/add"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <AddRoom />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/chat"
                  element={
                    <ProtectedRoute>
                      <Layout>
                        <Chat />
                      </Layout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute requireAdmin={true}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/my-matches"
                  element={
                    <ProtectedRoute>
                      <MyMatches />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/browse-apartments"
                  element={
                    <ProtectedRoute>
                      <BrowseApartments />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/favorites"
                  element={
                    <ProtectedRoute>
                      <Favorites />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/messages"
                  element={
                    <ProtectedRoute>
                      <Messages />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <MyProfile />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </motion.main>
            <ChatBox />
            <Footer />
          </div>
        </Router>
      </MatchingProvider>
    </AuthProvider>
  );
}

export default App;
