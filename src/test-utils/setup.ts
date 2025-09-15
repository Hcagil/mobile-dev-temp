import '@testing-library/react-native/extend-expect';

// Simple mock setup for Expo
jest.mock('expo-status-bar', () => ({
  StatusBar: 'StatusBar',
}));
