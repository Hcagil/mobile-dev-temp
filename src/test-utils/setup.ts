// Note: @testing-library/jest-native is deprecated, using built-in Jest matchers
// which are available in @testing-library/react-native v12.4+

// Simple mock setup for Expo
jest.mock('expo-status-bar', () => ({
  StatusBar: 'StatusBar',
}));
