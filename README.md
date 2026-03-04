# Diamond Bidding Mobile App

A React Native (Expo) mobile application for the Diamond Bidding System.

## Features

- User authentication with JWT tokens
- Role-based access control (Admin/User)
- Diamond management and viewing
- Bidding system
- Auction results viewing
- User management (Admin only)

## Tech Stack

- React Native with Expo
- TypeScript
- React Navigation v6
- Axios for API calls
- Expo SecureStore for token storage
- Jest + fast-check for testing

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Run tests:
   ```bash
   npm test
   ```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── screens/        # Screen components organized by feature
├── navigation/     # Navigation configuration
├── services/       # API service layer
├── context/        # React Context providers
├── types/          # TypeScript type definitions
├── utils/          # Utility functions
└── constants/      # App constants and configuration
```

## API Configuration

Update the `API_CONFIG.BASE_URL` in `src/constants/config.ts` to match your backend server URL.

## Testing

The app uses both unit tests and property-based tests:
- Unit tests for specific scenarios and edge cases
- Property-based tests for universal correctness properties

Run tests with:
```bash
npm test
```

## Development

This app consumes the existing Diamond Bidding System REST APIs without requiring any backend modifications.