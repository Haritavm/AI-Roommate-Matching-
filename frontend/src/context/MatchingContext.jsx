import React, { createContext, useContext, useReducer, useEffect } from "react";

const MatchingContext = createContext();

const initialState = {
  currentUser: null,
  surveyResponses: {},
  existingUsers: [
    {
      id: 1,
      name: "Sarah Johnson",
      age: 24,
      occupation: "Software Engineer",
      lifestyle: "Active",
      sleepHabits: "Early Bird (10 PM - 6 AM)",
      workHours: "9 AM - 5 PM",
      cleanliness: "Very Clean",
      socialBehavior: "Extroverted",
      roomPreferences: "Near window, quiet area",
      location: "Downtown",
      photo:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 2,
      name: "Emily Chen",
      age: 22,
      occupation: "Graduate Student",
      lifestyle: "Balanced",
      sleepHabits: "Night Owl (12 AM - 8 AM)",
      workHours: "Flexible",
      cleanliness: "Clean",
      socialBehavior: "Introverted",
      roomPreferences: "Ground floor, study area",
      location: "University District",
      photo:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 3,
      name: "Maria Rodriguez",
      age: 26,
      occupation: "Marketing Manager",
      lifestyle: "Social",
      sleepHabits: "Regular (11 PM - 7 AM)",
      workHours: "8 AM - 6 PM",
      cleanliness: "Very Clean",
      socialBehavior: "Extroverted",
      roomPreferences: "High floor, city view",
      location: "Midtown",
      photo:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 4,
      name: "Jessica Kim",
      age: 23,
      occupation: "Designer",
      lifestyle: "Creative",
      sleepHabits: "Irregular",
      workHours: "Flexible",
      cleanliness: "Moderate",
      socialBehavior: "Balanced",
      roomPreferences: "Creative space, natural light",
      location: "Arts District",
      photo:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    },
    {
      id: 5,
      name: "Amanda Wilson",
      age: 25,
      occupation: "Nurse",
      lifestyle: "Health-conscious",
      sleepHabits: "Early Bird (9 PM - 5 AM)",
      workHours: "Shift work",
      cleanliness: "Very Clean",
      socialBehavior: "Introverted",
      roomPreferences: "Quiet, near hospital",
      location: "Medical District",
      photo:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
  ],
  availableRooms: [
    {
      id: 1,
      name: "Sunset View Suite",
      type: "Twin Sharing",
      floor: 3,
      location: "Downtown",
      amenities: ["Balcony", "City View", "En-suite Bathroom", "Study Desk"],
      price: "$1200/month",
      occupancy: 1,
      maxOccupancy: 2,
      photos: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1560448075-bb485b067938?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=400&h=300&fit=crop",
      ],
      description:
        "Beautiful twin room with stunning sunset views of the city skyline. Features modern amenities and comfortable living space.",
    },
    {
      id: 2,
      name: "Garden Terrace Room",
      type: "Twin Sharing",
      floor: 1,
      location: "University District",
      amenities: [
        "Garden Access",
        "Quiet Area",
        "Study Corner",
        "Shared Kitchen",
      ],
      price: "$1000/month",
      occupancy: 0,
      maxOccupancy: 2,
      photos: [
        "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1560448075-bb485b067938?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
      ],
      description:
        "Peaceful ground floor room with direct access to the garden. Perfect for students who prefer a quiet study environment.",
    },
    {
      id: 3,
      name: "Skyline Loft",
      type: "Twin Sharing",
      floor: 5,
      location: "Midtown",
      amenities: [
        "Panoramic Views",
        "Modern Design",
        "Walk-in Closet",
        "Smart Home Features",
      ],
      price: "$1400/month",
      occupancy: 1,
      maxOccupancy: 2,
      photos: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1560448075-bb485b067938?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=400&h=300&fit=crop",
      ],
      description:
        "Luxurious high-floor room with breathtaking city views. Features modern amenities and spacious living area.",
    },
    {
      id: 4,
      name: "Creative Studio",
      type: "Twin Sharing",
      floor: 2,
      location: "Arts District",
      amenities: [
        "Art Space",
        "Natural Light",
        "Sound System",
        "Flexible Layout",
      ],
      price: "$1100/month",
      occupancy: 0,
      maxOccupancy: 2,
      photos: [
        "https://images.unsplash.com/photo-1560448075-bb485b067938?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
      ],
      description:
        "Inspiring space designed for creative professionals. Features abundant natural light and flexible workspace.",
    },
    {
      id: 5,
      name: "Wellness Suite",
      type: "Twin Sharing",
      floor: 4,
      location: "Medical District",
      amenities: [
        "Quiet Zone",
        "Fitness Corner",
        "Balcony",
        "Ergonomic Furniture",
      ],
      price: "$1300/month",
      occupancy: 0,
      maxOccupancy: 2,
      photos: [
        "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1560448075-bb485b067938?w=400&h=300&fit=crop",
      ],
      description:
        "Health-focused room with wellness amenities. Perfect for healthcare professionals who value peace and tranquility.",
    },
  ],
  matchingResults: [],
  isSurveyComplete: false,
};

function matchingReducer(state, action) {
  switch (action.type) {
    case "SET_CURRENT_USER":
      return { ...state, currentUser: action.payload };
    case "SET_SURVEY_RESPONSES":
      return { ...state, surveyResponses: action.payload };
    case "SET_MATCHING_RESULTS":
      return { ...state, matchingResults: action.payload };
    case "SET_SURVEY_COMPLETE":
      return { ...state, isSurveyComplete: action.payload };
    case "ADD_USER":
      return {
        ...state,
        existingUsers: [...state.existingUsers, action.payload],
      };
    case "UPDATE_ROOM_OCCUPANCY":
      return {
        ...state,
        availableRooms: state.availableRooms.map((room) =>
          room.id === action.payload.roomId
            ? { ...room, occupancy: action.payload.occupancy }
            : room
        ),
      };
    default:
      return state;
  }
}

export function MatchingProvider({ children }) {
  const [state, dispatch] = useReducer(matchingReducer, initialState);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem("matchingState");
    if (savedState) {
      const parsedState = JSON.parse(savedState);
      // Merge with initial state to ensure all properties exist
      Object.keys(parsedState).forEach((key) => {
        if (parsedState[key] !== undefined) {
          dispatch({
            type: `SET_${key.toUpperCase()}`,
            payload: parsedState[key],
          });
        }
      });
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("matchingState", JSON.stringify(state));
  }, [state]);

  return (
    <MatchingContext.Provider value={{ ...state, dispatch }}>
      {children}
    </MatchingContext.Provider>
  );
}

export function useMatching() {
  const context = useContext(MatchingContext);
  if (!context) {
    throw new Error("useMatching must be used within a MatchingProvider");
  }
  return context;
}
