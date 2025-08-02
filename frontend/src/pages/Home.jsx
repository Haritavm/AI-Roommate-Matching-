import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMatching } from "../context/MatchingContext";

const testimonials = [
  {
    name: "Priya S.",
    role: "Software Engineer, Bangalore",
    content:
      '"I was so anxious about finding a roommate in a new city. VoiceHarmony made it so easy and stress-free. I found a great friend, not just a roommate!"',
  },
  {
    name: "Ananya K.",
    role: "Marketing Manager, Mumbai",
    content:
      '"The voice chat was surprisingly insightful. It felt like talking to a friend. The match was spot on — we now share the same exciting habits, which is a blessing!"',
  },
  {
    name: "Rhea M.",
    role: "University Student, Delhi",
    content:
      '"As a student, safety was my biggest concern. The platform’s focus on a secure community for women gave me and my parents peace of mind."',
  },
];

const Home = () => {
  const navigate = useNavigate();
  const { currentUser } = useMatching();

  const handleFindMatch = (e) => {
    e.preventDefault();
    if (!currentUser) {
      navigate("/login");
    } else {
      navigate("/voice-survey");
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="w-full flex items-center justify-between px-8 py-6 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-pink-500 text-2xl mr-1">&#10084;&#65039;</span>
          <span className="font-bold text-xl text-purple-700">
            VoiceHarmony
          </span>
        </div>
        <div className="flex-1 flex justify-center">
          <input
            type="text"
            placeholder="Search..."
            className="px-6 py-3 rounded-full border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white text-purple-900 shadow w-full max-w-md"
          />
        </div>
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="text-purple-700 font-medium hover:text-purple-900"
          >
            Home
          </Link>

          <Link
            to="/login"
            className="bg-gradient-to-r from-purple-500 to-pink-400 hover:from-purple-600 hover:to-pink-500 text-white font-semibold px-6 py-2 rounded-full shadow transition-all duration-200 ml-2"
          >
            Login
          </Link>
        </div>
      </header>
      {/* Hero Section - We Found You a Perfect Match */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center px-4 md:px-8 gap-8">
          {/* Left: Headline, subtext, CTA */}
          <div className="flex-1 flex flex-col items-start justify-center md:pr-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 leading-tight">
              We Found You a{" "}
              <span className="bg-gradient-to-r from-purple-500 to-pink-400 bg-clip-text text-transparent">
                Perfect Match
              </span>
            </h1>
            <p className="text-base md:text-lg text-gray-700 mb-6 max-w-md">
              We designed a platform for women's co-living that replaces long,
              stressful forms with a simple, intelligent voice chat to find your
              ideal roommate.
            </p>
            <button
              onClick={handleFindMatch}
              className="bg-gradient-to-r from-purple-500 to-pink-400 hover:from-purple-600 hover:to-pink-500 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition-all duration-200 mb-4"
            >
              FIND A MATCH
            </button>
          </div>
          {/* Right: Main image with floating cards */}
          <div className="flex-1 flex flex-col items-center relative w-full max-w-lg">
            <div className="w-full h-80 bg-white rounded-2xl shadow-lg flex items-center justify-center overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80"
                alt="Two people connecting through technology"
                className="object-cover w-full h-full rounded-2xl"
              />
            </div>
            {/* Floating cards */}
            <div className="absolute right-4 bottom-8 flex flex-col gap-4 w-64">
              <div className="flex items-center bg-white rounded-xl shadow p-3">
                <span className="bg-gradient-to-r from-purple-500 to-pink-400 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 font-bold">
                  &#9733;
                </span>
                <div>
                  <span className="font-semibold text-gray-900">
                    10k+ Members
                  </span>
                  <span className="block text-xs text-gray-500">
                    Joined our community
                  </span>
                </div>
              </div>
              <div className="flex items-center bg-white rounded-xl shadow p-3">
                <span className="bg-gradient-to-r from-purple-500 to-pink-400 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 font-bold">
                  &#129302;
                </span>
                <div>
                  <span className="font-semibold text-gray-900">Smart AI</span>
                  <span className="block text-xs text-gray-500">
                    Intelligent matching
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Go Beyond Surveys Section */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 flex items-center justify-center mb-8 md:mb-0">
            <div className="w-full max-w-xs h-72 bg-white rounded-2xl shadow-lg flex items-center justify-center">
              <span className="text-xs text-purple-300">
                AI visual representation of AI analysis
              </span>
            </div>
          </div>
          <div className="flex-1 md:pl-12">
            <h2 className="text-2xl md:text-3xl font-bold text-purple-900 mb-4">
              Go Beyond Surveys.
              <br />
              Understand Personalities.
            </h2>
            <p className="text-lg text-purple-700 mb-6">
              Our voice analysis doesn't just hear your words; it understands
              the personality behind them. This is how we ensure genuine
              compatibility.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-purple-100 mr-3 mt-1">
                  <span className="text-green-500 text-xl">&#10003;</span>
                </span>
                <div>
                  <span className="font-semibold text-purple-900">
                    Conflict Resolution Style
                  </span>
                  <p className="text-purple-700 text-sm">
                    We identify if you're collaborative, compromising, or
                    avoidant to prevent future disappointments.
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-purple-100 mr-3 mt-1">
                  <span className="text-green-500 text-xl">&#10003;</span>
                </span>
                <div>
                  <span className="font-semibold text-purple-900">
                    Social Energy Levels
                  </span>
                  <p className="text-purple-700 text-sm">
                    Are you an introvert who recharges alone or an extrovert who
                    thrives in company? We find your match.
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-purple-100 mr-3 mt-1">
                  <span className="text-green-500 text-xl">&#10003;</span>
                </span>
                <div>
                  <span className="font-semibold text-purple-900">
                    Transparent Match Reports
                  </span>
                  <p className="text-purple-700 text-sm">
                    We don't just give you a match, we show you a compatibility
                    score and explain 'why' it's a good fit.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Find Your Vibe Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 text-purple-900">
            Find Your Vibe, Find Your Space
          </h2>
          <p className="text-center text-purple-700 mb-10 max-w-2xl mx-auto">
            From vibrant co-living hubs to quiet private rooms, discover a space
            that fits your lifestyle perfectly.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col justify-between min-h-[220px]">
              <div>
                <h3 className="text-gray-900 text-xl font-semibold mb-2">
                  Modern Co-Living Spaces
                </h3>
                <p className="text-gray-700 mb-4">
                  Live with a community in fully-furnished, vibrant homes.
                </p>
              </div>
              <button className="bg-pink-400 hover:bg-pink-500 text-white font-semibold px-6 py-2 rounded-full mt-auto transition-all duration-200">
                View Listings
              </button>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col justify-between min-h-[220px]">
              <div>
                <h3 className="text-gray-900 text-xl font-semibold mb-2">
                  Private Apartments
                </h3>
                <p className="text-gray-700 mb-4">
                  Enjoy your own space with the option to find a compatible
                  flatmate.
                </p>
              </div>
              <button className="bg-pink-400 hover:bg-pink-500 text-white font-semibold px-6 py-2 rounded-full mt-auto transition-all duration-200">
                View Listings
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <main className="flex-1 w-full">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center px-4 md:px-8 py-12 md:py-24 gap-8">
          {/* Left: Headline, subtext, CTA */}
          <div className="flex-1 flex flex-col items-start justify-center md:pr-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 leading-tight">
              We Found You a{" "}
              <span className="bg-gradient-to-r from-purple-500 to-pink-400 bg-clip-text text-transparent">
                Perfect Match
              </span>
            </h1>
            <p className="text-base md:text-lg text-gray-700 mb-6 max-w-md">
              We designed a platform for women's co-living that replaces long,
              stressful forms with a simple, intelligent voice chat to find your
              ideal roommate.
            </p>
            <Link
              to="/voice-survey"
              className="bg-gradient-to-r from-purple-500 to-pink-400 hover:from-purple-600 hover:to-pink-500 text-white font-semibold px-8 py-3 rounded-full shadow-lg transition-all duration-200 mb-4"
            >
              FIND A MATCH
            </Link>
          </div>
          {/* Right: Main image with floating cards */}
          <div className="flex-1 flex flex-col items-center relative w-full max-w-lg">
            <div className="w-full h-80 bg-white rounded-2xl shadow-lg flex items-center justify-center overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80"
                alt="Two people connecting through technology"
                className="object-cover w-full h-full rounded-2xl"
              />
            </div>
            {/* Floating cards */}
            <div className="absolute right-4 bottom-8 flex flex-col gap-4 w-64">
              <div className="flex items-center bg-white rounded-xl shadow p-3">
                <span className="bg-gradient-to-r from-purple-500 to-pink-400 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 font-bold">
                  &#9733;
                </span>
                <div>
                  <span className="font-semibold text-gray-900">
                    10k+ Members
                  </span>
                  <span className="block text-xs text-gray-500">
                    Joined our community
                  </span>
                </div>
              </div>
              <div className="flex items-center bg-white rounded-xl shadow p-3">
                <span className="bg-gradient-to-r from-purple-500 to-pink-400 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 font-bold">
                  &#129302;
                </span>
                <div>
                  <span className="font-semibold text-gray-900">Smart AI</span>
                  <span className="block text-xs text-gray-500">
                    Intelligent matching
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 text-purple-900">
              How It Works
            </h2>
            <p className="text-center text-purple-700 mb-10 max-w-2xl mx-auto">
              Finding your ideal roommate is now a simple, three-step
              conversation. Say goodbye to endless forms.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-purple-50 rounded-2xl shadow-lg p-8 flex flex-col items-center text-center">
                <div className="bg-gradient-to-r from-purple-500 to-pink-400 text-white rounded-full w-12 h-12 flex items-center justify-center mb-4 text-2xl">
                  1
                </div>
                <h3 className="font-bold text-lg mb-2 text-purple-900">
                  Start with a Chat
                </h3>
                <p className="text-purple-700 text-sm mb-2">
                  Answer a few simple questions in a natural voice conversation
                  with our AI assistant, Ara. It takes less than 3 minutes.
                </p>
              </div>
              <div className="bg-purple-50 rounded-2xl shadow-lg p-8 flex flex-col items-center text-center">
                <div className="bg-gradient-to-r from-purple-500 to-pink-400 text-white rounded-full w-12 h-12 flex items-center justify-center mb-4 text-2xl">
                  2
                </div>
                <h3 className="font-bold text-lg mb-2 text-purple-900">
                  Smart Matching
                </h3>
                <p className="text-purple-700 text-sm mb-2">
                  Our AI analyzes your lifestyle, habits, and personality to
                  find the most compatible roommates from our community.
                </p>
              </div>
              <div className="bg-purple-50 rounded-2xl shadow-lg p-8 flex flex-col items-center text-center">
                <div className="bg-gradient-to-r from-purple-500 to-pink-400 text-white rounded-full w-12 h-12 flex items-center justify-center mb-4 text-2xl">
                  3
                </div>
                <h3 className="font-bold text-lg mb-2 text-purple-900">
                  Meet Your Roommate
                </h3>
                <p className="text-purple-700 text-sm mb-2">
                  Receive your top match with a clear compatibility score and
                  reasons. Confidently connect and start your co-living journey.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-purple-50">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 text-purple-900">
              Loved by Women Across India
            </h2>
            <p className="text-center text-purple-700 mb-10 max-w-2xl mx-auto">
              Here’s what our members have to say about their experience.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="bg-white rounded-2xl shadow-lg p-8 flex flex-col"
                >
                  <p className="text-purple-800 mb-4">{t.content}</p>
                  <div className="mt-auto">
                    <span className="font-semibold text-purple-900">
                      {t.name}
                    </span>
                    <span className="block text-xs text-purple-500">
                      {t.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="bg-gradient-to-r from-purple-600 to-pink-400 rounded-2xl shadow-lg py-12 px-6">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Ready to Find Your Perfect Roommate?
              </h2>
              <p className="text-lg text-white mb-8">
                Join thousands of women who have found a safe and happy home
                through VoiceHarmony. Your journey starts with a simple
                conversation.
              </p>
              <Link
                to="/voice-survey"
                className="bg-white text-purple-700 hover:bg-purple-100 font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-200 inline-flex items-center shadow"
              >
                START YOUR 3-MINUTE CHAT
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-purple-100 py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-purple-700 font-bold text-lg">VoiceHarmony</div>
          <div className="text-xs text-purple-400">
            © 2025 VoiceHarmony. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
