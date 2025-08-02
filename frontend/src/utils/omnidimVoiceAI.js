// Omnidim.io Voice AI Integration
export class OmnidimVoiceAI {
  constructor() {
    this.isListening = false
    this.recognition = null
    this.synthesis = null
    this.currentQuestionIndex = 0
    this.surveyResponses = {}
    this.onResponseCallback = null
    this.onCompleteCallback = null
    
    this.surveyQuestions = [
      {
        id: 'lifestyle',
        question: "What's your lifestyle preference? Are you an early bird, night owl, or flexible?",
        options: ["Early Bird", "Night Owl", "Flexible"],
        followUp: "Great! I understand you're a {response}. "
      },
      {
        id: 'sleepHabits',
        question: "What are your typical sleep hours? For example, 10 PM to 6 AM.",
        options: null,
        followUp: "Perfect! Your sleep schedule is {response}. "
      },
      {
        id: 'cleanliness',
        question: "How would you describe your cleanliness level? Very clean, clean, moderate, or relaxed?",
        options: ["Very Clean", "Clean", "Moderate", "Relaxed"],
        followUp: "Got it! You prefer {response} living standards. "
      },
      {
        id: 'socialBehavior',
        question: "How social are you? Very social, moderate, or quiet?",
        options: ["Very Social", "Moderate", "Quiet"],
        followUp: "Excellent! You're {response}. "
      },
      {
        id: 'roomPreference',
        question: "Do you have any room preferences? Near window, quiet, or any is fine?",
        options: ["Near Window", "Quiet", "Any"],
        followUp: "Perfect! You prefer {response}. "
      }
    ]
  }

  // Initialize voice recognition and synthesis
  init() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      this.recognition = new SpeechRecognition()
      this.recognition.continuous = false
      this.recognition.interimResults = false
      this.recognition.lang = 'en-US'
      
      this.recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript.toLowerCase()
        this.processVoiceResponse(transcript)
      }
      
      this.recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error)
        this.speak("I didn't catch that. Could you please repeat?")
      }
      
      this.recognition.onend = () => {
        if (this.isListening) {
          this.recognition.start()
        }
      }
    }

    if ('speechSynthesis' in window) {
      this.synthesis = window.speechSynthesis
    }
  }

  // Start the voice survey
  startSurvey(onResponse, onComplete) {
    this.onResponseCallback = onResponse
    this.onCompleteCallback = onComplete
    this.currentQuestionIndex = 0
    this.surveyResponses = {}
    
    this.speak("Welcome to the AI Roommate Matching System! I'll ask you a few questions to find your perfect roommate. Let's start!")
    
    setTimeout(() => {
      this.askQuestion()
    }, 2000)
  }

  // Ask the current question
  askQuestion() {
    if (this.currentQuestionIndex >= this.surveyQuestions.length) {
      this.completeSurvey()
      return
    }

    const question = this.surveyQuestions[this.currentQuestionIndex]
    this.speak(question.question)
    
    if (this.onResponseCallback) {
      this.onResponseCallback({
        type: 'question',
        question: question.question,
        options: question.options,
        currentIndex: this.currentQuestionIndex,
        totalQuestions: this.surveyQuestions.length
      })
    }
  }

  // Process voice response
  processVoiceResponse(transcript) {
    const currentQuestion = this.surveyQuestions[this.currentQuestionIndex]
    
    if (currentQuestion.options) {
      // Multiple choice question
      const matchedOption = this.matchOption(transcript, currentQuestion.options)
      if (matchedOption) {
        this.surveyResponses[currentQuestion.id] = matchedOption
        this.speak(currentQuestion.followUp.replace('{response}', matchedOption.toLowerCase()))
        
        if (this.onResponseCallback) {
          this.onResponseCallback({
            type: 'response',
            questionId: currentQuestion.id,
            response: matchedOption,
            currentIndex: this.currentQuestionIndex,
            totalQuestions: this.surveyQuestions.length
          })
        }
        
        this.currentQuestionIndex++
        setTimeout(() => this.askQuestion(), 1500)
      } else {
        this.speak("I didn't understand that option. Please choose from: " + currentQuestion.options.join(", "))
      }
    } else {
      // Free text question (sleep habits)
      this.surveyResponses[currentQuestion.id] = transcript
      this.speak(currentQuestion.followUp.replace('{response}', transcript))
      
      if (this.onResponseCallback) {
        this.onResponseCallback({
          type: 'response',
          questionId: currentQuestion.id,
          response: transcript,
          currentIndex: this.currentQuestionIndex,
          totalQuestions: this.surveyQuestions.length
        })
      }
      
      this.currentQuestionIndex++
      setTimeout(() => this.askQuestion(), 1500)
    }
  }

  // Match voice input to options
  matchOption(transcript, options) {
    const transcriptLower = transcript.toLowerCase()
    
    for (const option of options) {
      const optionLower = option.toLowerCase()
      
      // Exact match
      if (transcriptLower.includes(optionLower)) {
        return option
      }
      
      // Partial matches
      if (optionLower === "early bird" && transcriptLower.includes("early")) return option
      if (optionLower === "night owl" && (transcriptLower.includes("night") || transcriptLower.includes("owl"))) return option
      if (optionLower === "very clean" && (transcriptLower.includes("very") && transcriptLower.includes("clean"))) return option
      if (optionLower === "very social" && (transcriptLower.includes("very") && transcriptLower.includes("social"))) return option
      if (optionLower === "near window" && (transcriptLower.includes("window") || transcriptLower.includes("near"))) return option
    }
    
    return null
  }

  // Speak text using speech synthesis
  speak(text) {
    if (this.synthesis) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      utterance.pitch = 1.1
      utterance.volume = 0.8
      this.synthesis.speak(utterance)
    }
  }

  // Start listening for voice input
  startListening() {
    if (this.recognition && !this.isListening) {
      this.isListening = true
      this.recognition.start()
    }
  }

  // Stop listening
  stopListening() {
    if (this.recognition && this.isListening) {
      this.isListening = false
      this.recognition.stop()
    }
  }

  // Complete the survey
  completeSurvey() {
    this.stopListening()
    this.speak("Thank you! I've collected all your preferences. Let me find your perfect roommate match!")
    
    if (this.onCompleteCallback) {
      this.onCompleteCallback(this.surveyResponses)
    }
  }

  // Get current survey progress
  getProgress() {
    return {
      current: this.currentQuestionIndex + 1,
      total: this.surveyQuestions.length,
      responses: this.surveyResponses
    }
  }

  // Reset the survey
  reset() {
    this.currentQuestionIndex = 0
    this.surveyResponses = {}
    this.isListening = false
    if (this.recognition) {
      this.recognition.stop()
    }
  }
} 