// AI-Powered Roommate Matching Algorithm
export class RoommateMatcher {
  constructor() {
    this.compatibilityWeights = {
      lifestyle: 0.25,
      sleepHabits: 0.20,
      cleanliness: 0.20,
      socialBehavior: 0.15,
      workHours: 0.10,
      roomPreference: 0.10
    }
  }

  // Calculate compatibility score between two users
  calculateCompatibility(user1, user2) {
    let totalScore = 0
    let maxScore = 0

    // Lifestyle compatibility
    const lifestyleScore = this.compareLifestyle(user1.lifestyle, user2.lifestyle)
    totalScore += lifestyleScore * this.compatibilityWeights.lifestyle
    maxScore += this.compatibilityWeights.lifestyle

    // Sleep habits compatibility
    const sleepScore = this.compareSleepHabits(user1.sleepHabits, user2.sleepHabits)
    totalScore += sleepScore * this.compatibilityWeights.sleepHabits
    maxScore += this.compatibilityWeights.sleepHabits

    // Cleanliness compatibility
    const cleanlinessScore = this.compareCleanliness(user1.cleanliness, user2.cleanliness)
    totalScore += cleanlinessScore * this.compatibilityWeights.cleanliness
    maxScore += this.compatibilityWeights.cleanliness

    // Social behavior compatibility
    const socialScore = this.compareSocialBehavior(user1.socialBehavior, user2.socialBehavior)
    totalScore += socialScore * this.compatibilityWeights.socialBehavior
    maxScore += this.compatibilityWeights.socialBehavior

    // Work hours compatibility
    const workScore = this.compareWorkHours(user1.workHours, user2.workHours)
    totalScore += workScore * this.compatibilityWeights.workHours
    maxScore += this.compatibilityWeights.workHours

    // Room preference compatibility
    const roomScore = this.compareRoomPreferences(user1.roomPreference, user2.roomPreference)
    totalScore += roomScore * this.compatibilityWeights.roomPreference
    maxScore += this.compatibilityWeights.roomPreference

    return Math.round((totalScore / maxScore) * 100)
  }

  // Compare lifestyle preferences
  compareLifestyle(lifestyle1, lifestyle2) {
    if (lifestyle1 === lifestyle2) return 1.0
    if (lifestyle1 === "Flexible" || lifestyle2 === "Flexible") return 0.8
    if ((lifestyle1 === "Early Bird" && lifestyle2 === "Night Owl") || 
        (lifestyle1 === "Night Owl" && lifestyle2 === "Early Bird")) return 0.3
    return 0.6
  }

  // Compare sleep habits
  compareSleepHabits(habits1, habits2) {
    // Extract sleep times and calculate overlap
    const time1 = this.extractSleepTime(habits1)
    const time2 = this.extractSleepTime(habits2)
    
    if (!time1 || !time2) return 0.7 // Default score if parsing fails
    
    const overlap = this.calculateSleepOverlap(time1, time2)
    return Math.max(0.3, overlap)
  }

  // Compare cleanliness levels
  compareCleanliness(clean1, clean2) {
    const levels = {
      "Very Clean": 3,
      "Clean": 2,
      "Moderate": 1,
      "Relaxed": 0
    }
    
    const diff = Math.abs(levels[clean1] - levels[clean2])
    if (diff === 0) return 1.0
    if (diff === 1) return 0.8
    if (diff === 2) return 0.5
    return 0.2
  }

  // Compare social behavior
  compareSocialBehavior(social1, social2) {
    if (social1 === social2) return 1.0
    if (social1 === "Moderate" || social2 === "Moderate") return 0.8
    if ((social1 === "Very Social" && social2 === "Quiet") || 
        (social1 === "Quiet" && social2 === "Very Social")) return 0.4
    return 0.6
  }

  // Compare work hours
  compareWorkHours(hours1, hours2) {
    if (hours1 === hours2) return 1.0
    if (hours1 === "Flexible" || hours2 === "Flexible") return 0.8
    return 0.6
  }

  // Compare room preferences
  compareRoomPreferences(pref1, pref2) {
    if (pref1 === pref2) return 1.0
    if (pref1 === "Any" || pref2 === "Any") return 0.8
    return 0.6
  }

  // Extract sleep time from string
  extractSleepTime(sleepString) {
    const match = sleepString.match(/(\d{1,2}):?(\d{2})?\s*(AM|PM)\s*-\s*(\d{1,2}):?(\d{2})?\s*(AM|PM)/)
    if (!match) return null
    
    const [, startHour, startMin = "00", startAMPM, endHour, endMin = "00", endAMPM] = match
    return {
      start: this.convertTo24Hour(parseInt(startHour), startAMPM, parseInt(startMin)),
      end: this.convertTo24Hour(parseInt(endHour), endAMPM, parseInt(endMin))
    }
  }

  // Convert 12-hour to 24-hour format
  convertTo24Hour(hour, ampm, minute = 0) {
    if (ampm === "PM" && hour !== 12) hour += 12
    if (ampm === "AM" && hour === 12) hour = 0
    return hour * 60 + minute
  }

  // Calculate sleep overlap
  calculateSleepOverlap(time1, time2) {
    const overlap = Math.min(time1.end, time2.end) - Math.max(time1.start, time2.start)
    const totalSleep = Math.max(time1.end - time1.start, time2.end - time2.start)
    
    if (overlap <= 0) return 0.3 // No overlap
    if (overlap >= totalSleep * 0.8) return 1.0 // High overlap
    if (overlap >= totalSleep * 0.5) return 0.8 // Medium overlap
    return 0.5 // Low overlap
  }

  // Find best roommate matches
  findBestMatches(newUser, existingUsers, availableRooms) {
    const matcher = new RoommateMatcher()
    const matches = []

    // Calculate compatibility with each existing user
    existingUsers.forEach(existingUser => {
      const compatibilityScore = matcher.calculateCompatibility(newUser, existingUser)
      
      // Find suitable room for this match
      const suitableRoom = this.findSuitableRoom(newUser, existingUser, availableRooms)
      
      matches.push({
        roommate: existingUser,
        compatibilityScore,
        suggestedRoom: suitableRoom,
        matchLevel: this.getMatchLevel(compatibilityScore),
        explanation: this.generateExplanation(newUser, existingUser, compatibilityScore)
      })
    })

    // Sort by compatibility score (highest first)
    matches.sort((a, b) => b.compatibilityScore - a.compatibilityScore)

    return matches
  }

  // Find suitable room for a match
  findSuitableRoom(newUser, existingUser, availableRooms) {
    const twinRooms = availableRooms.filter(room => 
      room.type === "Twin" && room.occupants.length < 2
    )

    if (twinRooms.length === 0) return null

    // Score rooms based on preferences
    const scoredRooms = twinRooms.map(room => {
      let score = 0
      
      // Window preference
      if (newUser.roomPreference === "Near Window" && room.nearWindow) score += 2
      if (existingUser.roomPreference === "Near Window" && room.nearWindow) score += 2
      
      // Floor preference
      if (newUser.floorPreference === "Ground Floor" && room.floor === 1) score += 1
      if (newUser.floorPreference === "Upper Floor" && room.floor > 1) score += 1
      if (existingUser.floorPreference === "Ground Floor" && room.floor === 1) score += 1
      if (existingUser.floorPreference === "Upper Floor" && room.floor > 1) score += 1
      
      return { ...room, score }
    })

    // Return the room with highest score
    scoredRooms.sort((a, b) => b.score - a.score)
    return scoredRooms[0] || twinRooms[0]
  }

  // Get match level based on score
  getMatchLevel(score) {
    if (score >= 85) return "High"
    if (score >= 70) return "Medium"
    return "Low"
  }

  // Generate explanation for match
  generateExplanation(newUser, existingUser, score) {
    const explanations = []
    
    if (newUser.lifestyle === existingUser.lifestyle) {
      explanations.push("You both have similar lifestyle preferences")
    }
    
    if (newUser.cleanliness === existingUser.cleanliness) {
      explanations.push("You share the same cleanliness standards")
    }
    
    if (newUser.socialBehavior === existingUser.socialBehavior) {
      explanations.push("You have compatible social preferences")
    }
    
    if (score >= 85) {
      explanations.push("This is an excellent match with high compatibility across all factors")
    } else if (score >= 70) {
      explanations.push("This is a good match with compatible lifestyle preferences")
    } else {
      explanations.push("While there are some differences, this match offers good balance")
    }
    
    return explanations.join(". ")
  }
} 