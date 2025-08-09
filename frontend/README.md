# Room Rental App - Frontend

A modern, responsive React frontend for the Room Rental platform built with TypeScript, Tailwind CSS, and Vite.

## Features

### User Features
- **Authentication**: Secure login and registration with JWT
- **Room Browsing**: Browse available rooms with filters (BHK, location)
- **Room Details**: View detailed room information with image galleries
- **Visit Scheduling**: Schedule visits to rooms with date/time picker
- **Visit Management**: View and track scheduled visits

### Admin Features
- **Room Management**: Create and delete room listings with photo uploads
- **Visit Tracking**: View all scheduled visits with user contact information
- **Dashboard**: Comprehensive admin interface for managing the platform

### Design Features
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Modern UI**: Clean, professional interface with smooth animations
- **Interactive Elements**: Hover states, transitions, and micro-interactions
- **Accessible**: Proper contrast ratios and keyboard navigation

## Tech Stack

- **React 18** with TypeScript
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Axios** for API calls
- **Vite** for development and building

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Update the API base URL in `.env`:
   ```
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── auth/            # Authentication forms
│   ├── common/          # Layout and shared components
│   └── rooms/           # Room-related components
├── context/             # React context providers
├── pages/               # Page components
│   └── admin/           # Admin-specific pages
├── services/            # API service layers
├── types/               # TypeScript type definitions
└── utils/               # Utility functions
```

## API Integration

The frontend integrates with the Node.js/Express backend through:

- **Auth Service**: User registration and login
- **Room Service**: Room CRUD operations and filtering
- **Visit Service**: Visit scheduling and management

## Environment Variables

- `VITE_API_BASE_URL`: Backend API base URL (default: http://localhost:5000/api)

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.