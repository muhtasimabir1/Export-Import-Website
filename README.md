# ImportExport Hub

Live Site URL: 

A modern web platform where users can manage exports, browse global products, and import any product into their personal "My Imports" section with one click.

## Features

- **User Authentication**: Secure login and registration with Firebase, including Google Sign-In support with proper password validation (uppercase, lowercase, minimum 6 characters)

- **Product Management**: Users can add, update, and delete their own export products with detailed information including images, prices, ratings, origin country, and available quantities

- **Smart Import System**: One-click product importing with intelligent quantity validation that prevents importing more than available stock, with real-time quantity updates in the database

- **Advanced Search**: Search functionality on the All Products page to quickly find products by name with real-time filtering

- **Responsive Design**: Fully responsive layout optimized for mobile, tablet, and desktop devices with consistent styling and proper spacing

- **Dark/Light Mode**: Theme toggle for comfortable viewing in any lighting condition with persistent user preference storage

- **Dynamic Page Titles**: Each page has its own unique title for better SEO and user experience

- **Real-time Sync**: All product quantities update automatically when products are imported, maintaining accurate inventory

- **Private Routes**: Protected pages ensuring only authenticated users can access import/export features

- **Modern UI/UX**: Clean, professional interface with smooth transitions, toast notifications instead of alerts, and intuitive navigation

## Technology Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB
- Authentication: Firebase
- Styling: Tailwind CSS
- Icons: React Icons
- Notifications: React Hot Toast
- Routing: React Router DOM

## Setup Instructions

### Prerequisites
1. MongoDB connection string (MongoDB Atlas or local MongoDB)
2. Firebase project credentials

### Environment Variables
Add the following secrets:

**Backend:**
- `MONGODB_URI`: Your MongoDB connection string from MongoDB Atlas
  - Format: `mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority`
  - **Important**: Make sure to replace `<password>` with your actual password in the connection string
  - **Network Access**: Whitelist `0.0.0.0/0` in MongoDB Atlas Network Access settings to allow connections

**Frontend (add to Secrets with VITE_ prefix):**
- `VITE_FIREBASE_API_KEY`: Your Firebase API key
- `VITE_FIREBASE_AUTH_DOMAIN`: Your Firebase auth domain
- `VITE_FIREBASE_PROJECT_ID`: Your Firebase project ID
- `VITE_FIREBASE_STORAGE_BUCKET`: Your Firebase storage bucket
- `VITE_FIREBASE_MESSAGING_SENDER_ID`: Your Firebase messaging sender ID
- `VITE_FIREBASE_APP_ID`: Your Firebase app ID

### Getting Started (Development)
1. Add all required environment variables
2. Click Run
3. The application will be available at port 5000 (frontend with hot reload)

### Production Deployment
For deploying to production:
1. Build the frontend: `npm run build`
2. Run the production server: `npm run prod`
3. The application will serve the built frontend and API on port 3000

Note: Make sure to configure Firebase credentials and MongoDB connection string before deployment.

## Project Structure
```
├── server/           # Backend Express server
├── src/
│   ├── components/   # Reusable React components
│   ├── contexts/     # React contexts (Auth, Theme)
│   ├── pages/        # Page components
│   ├── App.jsx       # Main app component
│   └── firebase.config.js  # Firebase configuration
├── public/           # Static assets
└── README.md
```