# School Parent Portal - Hybrid Mobile App

A comprehensive mobile application for parents to manage and track their children's academic progress, attendance, fees, and communication with the school.

## Features

- **Authentication**: Secure login with session management
- **Dashboard**: Overview of student information and quick access
- **Attendance**: Track daily attendance with calendar view
- **Grades**: View grades, report cards, and academic performance
- **Assignments**: Check homework and assignment submissions
- **Fees**: Monitor fee payment status and history
- **Announcements**: Receive school-wide notifications
- **Messages**: Direct communication with teachers
- **Calendar**: View school events and important dates
- **Profile**: Manage student and parent information

## Technology Stack

- **Framework**: Ionic 7 + Angular 17
- **Language**: TypeScript
- **Mobile**: Capacitor 5 (iOS & Android)
- **UI**: Ionic Components
- **State Management**: Angular Services

## Project Structure

```
school-parent-portal/
├── src/
│   ├── app/
│   │   ├── pages/          # Application pages
│   │   ├── services/       # Business logic services
│   │   ├── models/         # TypeScript interfaces
│   │   ├── guards/         # Route guards
│   │   └── components/     # Reusable components
│   ├── assets/             # Images and static files
│   ├── theme/              # Global styling
│   └── environments/       # Environment configs
├── capacitor.config.ts     # Capacitor configuration
├── ionic.config.json       # Ionic configuration
└── package.json            # Dependencies
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Ionic CLI: `npm install -g @ionic/cli`
- For iOS: Xcode
- For Android: Android Studio

### Installation

```bash
# Install dependencies
npm install

# Run in browser
ionic serve

# Build for production
ionic build

# Add platforms
ionic cap add ios
ionic cap add android

# Sync with native projects
ionic cap sync

# Open in native IDE
ionic cap open ios
ionic cap open android
```

## Development

```bash
# Start development server
npm start

# Run linting
npm run lint

# Run tests
npm test

# Build for production
npm run build
```

## Mock Data

The application currently uses mock data services. To integrate with a real backend:

1. Update the API endpoints in `src/environments/environment.ts`
2. Modify services in `src/app/services/` to call actual APIs
3. Implement proper authentication token management

## Features Overview

### For Parents

- View multiple children's information
- Real-time attendance tracking
- Grade monitoring and report cards
- Assignment deadlines and submissions
- Fee payment tracking
- Direct messaging with teachers
- Push notifications for important updates
- Event calendar integration

### Security

- Secure authentication
- Session management
- Route guards for protected pages
- Biometric authentication support (planned)

## License

MIT License - See LICENSE file for details

## Support

For support, email support@school-portal.com or visit our help center.
