import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, DollarSign, Users, Star, Eye } from "lucide-react";

const Rooms = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Mock data for rooms
  const rooms = [
    {
      id: 1,
      title: "Modern Studio Apartment",
      location: "Downtown, City Center",
      price: 1200,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=300&fit=crop",
      amenities: ["WiFi", "Kitchen", "Balcony", "Parking"],
      description:
        "Beautiful modern studio with city views and all amenities included.",
      available: true,
    },
    {
      id: 2,
      title: "Cozy 2-Bedroom Flat",
      location: "Suburban Area, Quiet Street",
      price: 1800,
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&h=300&fit=crop",
      amenities: ["WiFi", "Kitchen", "Garden", "Pet Friendly"],
      description:
        "Spacious 2-bedroom apartment with garden access and pet-friendly policy.",
      available: true,
    },
    {
      id: 3,
      title: "Luxury Penthouse Suite",
      location: "High-Rise, Premium District",
      price: 3500,
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=300&fit=crop",
      amenities: ["WiFi", "Kitchen", "Pool", "Gym", "Concierge"],
      description:
        "Luxurious penthouse with panoramic views and premium amenities.",
      available: true,
    },
    {
      id: 4,
      title: "Student-Friendly Room",
      location: "University District",
      price: 800,
      rating: 4.4,
      image:
        "https://images.unsplash.com/photo-1560448075-bb485b067938?w=500&h=300&fit=crop",
      amenities: ["WiFi", "Study Desk", "Shared Kitchen"],
      description:
        "Perfect for students with study space and shared facilities.",
      available: true,
    },
  ];

  const categories = [
    { id: "all", label: "All Rooms" },
    { id: "studio", label: "Studio" },
    { id: "1bed", label: "1 Bedroom" },
    { id: "2bed", label: "2+ Bedrooms" },
    { id: "luxury", label: "Luxury" },
  ];

  const filteredRooms = rooms.filter((room) => {
    const matchesSearch =
      room.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      room.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" ||
      room.title.toLowerCase().includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const handle360View = (roomId) => {
    // TODO: Implement 360° view functionality
    console.log(`Opening 360° view for room ${roomId}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Available Rooms
          </h1>
          <p className="text-gray-600">
            Find your perfect living space with our curated selection
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search rooms by location or title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        <div className="flex gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === category.id
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRooms.map((room) => (
          <motion.div
            key={room.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 overflow-hidden border border-gray-200"
          >
            {/* Room Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={room.image}
                alt={room.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => handle360View(room.id)}
                  className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors"
                  title="360° View"
                >
                  <Eye className="w-4 h-4 text-gray-700" />
                </button>
                {room.available && (
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    Available
                  </span>
                )}
              </div>
            </div>

            {/* Room Details */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-gray-900">
                  {room.title}
                </h3>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium text-gray-700">
                    {room.rating}
                  </span>
                </div>
              </div>

              <div className="flex items-center text-gray-600 mb-3">
                <MapPin className="w-4 h-4 mr-1" />
                <span className="text-sm">{room.location}</span>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {room.description}
              </p>

              {/* Amenities */}
              <div className="flex flex-wrap gap-2 mb-4">
                {room.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="px-2 py-1 bg-secondary-100 text-secondary-700 text-xs rounded-full"
                  >
                    {amenity}
                  </span>
                ))}
              </div>

              {/* Price and Action */}
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <DollarSign className="w-4 h-4 text-secondary-600 mr-1" />
                  <span className="text-2xl font-bold text-gray-900">
                    ${room.price}
                  </span>
                  <span className="text-gray-600 ml-1">/month</span>
                </div>
                <button className="px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredRooms.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No rooms found
          </h3>
          <p className="text-gray-600">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
};

export default Rooms;
