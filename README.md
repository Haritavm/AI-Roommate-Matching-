# AI-Powered Roommate Matching System

A modern, voice-first roommate matching application for women's co-living spaces, powered by AI and Omnidim.io Voice Assistant with user authentication.

## 🚀 Features

- **User Authentication**: Secure login and registration system
- **Voice-First Experience**: Use Omnidim.io's Voice AI to answer questions naturally
- **AI-Powered Matching**: Advanced algorithm considers lifestyle, sleep habits, cleanliness, and social preferences
- **Smart Room Allocation**: Get matched with compatible roommates and assigned to the perfect room
- **Personalized Dashboard**: User dashboard with statistics and quick actions
- **Admin Panel**: Complete management interface for users, rooms, and analytics
- **Minimal Input, Maximum Insight**: Just 5 questions to capture essential compatibility attributes
- **Transparent Results**: Get detailed explanations of why matches were chosen with compatibility scores
- **Privacy & Ethics**: Built with privacy in mind, no biases based on race, religion, or personal characteristics

## 🛠️ Technology Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Voice AI**: Omnidim.io integration with Web Speech API
- **State Management**: React Context API
- **Routing**: React Router DOM
- **Authentication**: Custom auth system with localStorage

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- Modern web browser with microphone support

## 🔐 Authentication

### Demo Credentials

The application includes demo accounts for testing:

**Admin Account:**

- Email: `admin@roommate.com`
- Password: `admin123`

**User Account:**

- Email: `user@roommate.com`
- Password: `user123`

### Registration

New users can create accounts with:

- Full name
- Email address
- Password (minimum 6 characters)
- Password confirmation

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The application will start on `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

### 4. Preview Production Build

```bash
npm run preview
```

## 🎯 How to Use

### For New Users

1. **Register an Account**

   - Click "Get Started" on the homepage
   - Fill in your details and create an account
   - You'll be redirected to the dashboard

2. **Complete Voice Survey**

   - Navigate to "Voice Survey" from the dashboard
   - Answer 5 questions using your voice
   - Review your responses and submit

3. **View Results**
   - Check the "Results" page for your matches
   - See compatibility scores and explanations
   - View suggested room assignments

### For Existing Users

1. **Sign In**

   - Use your email and password to log in
   - Access your personalized dashboard

2. **Dashboard Features**
   - View statistics and recent activity
   - Quick access to voice survey and results
   - Admin panel (if you have admin privileges)

### For Administrators

1. **Access Admin Dashboard**
   - Log in with admin credentials
   - Navigate to the "Admin" page
   - View all users and their profiles
   - Monitor room availability and assignments
   - Track matching analytics

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Navigation header with auth
│   └── ProtectedRoute.jsx # Authentication wrapper
├── context/            # React Context for state management
│   ├── AuthContext.jsx # Authentication state
│   └── MatchingContext.jsx # Matching data state
├── pages/              # Main application pages
│   ├── Home.jsx        # Landing page
│   ├── Login.jsx       # Authentication page
│   ├── Register.jsx    # Registration page
│   ├── Dashboard.jsx   # User dashboard
│   ├── VoiceSurvey.jsx # Voice survey interface
│   ├── MatchingResults.jsx # Results display
│   └── AdminDashboard.jsx # Admin interface
├── utils/              # Utility functions
│   ├── matchingAlgorithm.js # AI matching logic
│   └── omnidimVoiceAI.js   # Voice AI integration
├── App.jsx             # Main application component
├── main.jsx           # Application entry point
└── index.css          # Global styles
```

## 🔐 Authentication System

### Features

- **User Registration**: Secure account creation
- **User Login**: Email/password authentication
- **Session Management**: Persistent login state
- **Protected Routes**: Automatic redirection for unauthenticated users
- **Role-Based Access**: Admin and user roles
- **Logout Functionality**: Secure session termination

### Security

- **Password Validation**: Minimum length and confirmation requirements
- **Input Sanitization**: Form validation and error handling
- **Local Storage**: Secure token storage (for demo purposes)
- **Route Protection**: Automatic redirects for unauthorized access

## 🧠 AI Matching Algorithm

The system uses a sophisticated matching algorithm that considers:

- **Lifestyle Compatibility** (25% weight)
- **Sleep Habits** (20% weight)
- **Cleanliness Standards** (20% weight)
- **Social Behavior** (15% weight)
- **Work Hours** (10% weight)
- **Room Preferences** (10% weight)

### Compatibility Scoring

- **85%+**: High Match (Excellent compatibility)
- **70-84%**: Medium Match (Good compatibility)
- **<70%**: Low Match (Basic compatibility)

## 🎤 Voice AI Integration

The application integrates Omnidim.io's Voice AI technology:

- **Speech Recognition**: Uses Web Speech API for voice input
- **Speech Synthesis**: Provides natural voice feedback
- **Conversational Flow**: Dynamic question progression based on responses
- **Error Handling**: Graceful fallback for voice recognition issues

## 🎨 Design System

The application features a modern, accessible design:

- **Color Palette**: Blue and purple gradients with semantic colors
- **Typography**: Inter font family for optimal readability
- **Components**: Reusable card, button, and input components
- **Animations**: Smooth transitions and micro-interactions
- **Responsive**: Mobile-first design approach

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_APP_TITLE=AI Roommate Matcher
VITE_APP_DESCRIPTION=AI-Powered Roommate Matching for Women's Co-Living Spaces
```

### Customization

- **Survey Questions**: Modify questions in `src/utils/omnidimVoiceAI.js`
- **Matching Weights**: Adjust algorithm weights in `src/utils/matchingAlgorithm.js`
- **Room Types**: Update room configuration in `src/context/MatchingContext.jsx`
- **Styling**: Customize design system in `src/index.css`

## 🧪 Testing

### Manual Testing

1. **Authentication**: Test login, registration, and logout flows
2. **Voice Survey**: Test voice recognition with different accents and speech patterns
3. **Matching Algorithm**: Verify compatibility scores with various user profiles
4. **Room Assignment**: Test room allocation logic with different scenarios
5. **Admin Dashboard**: Verify all CRUD operations and analytics

### Browser Compatibility

- Chrome (recommended for voice features)
- Firefox
- Safari
- Edge

## 🚀 Deployment

### Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. Deploy: `vercel`

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

### Other Platforms

The application can be deployed to any static hosting platform that supports React applications.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Omnidim.io** for Voice AI technology
- **Tailwind CSS** for the design system
- **Framer Motion** for animations
- **Lucide React** for icons

## 📞 Support

For support or questions, please open an issue in the repository or contact the development team.

---

**Built with ❤️ for women's co-living spaces**
