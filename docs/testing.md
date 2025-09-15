# Testing Guide

## Testing Philosophy

Our testing strategy follows the testing pyramid:

- **Unit Tests (70%)**: Test individual functions and components
- **Integration Tests (20%)**: Test component interactions
- **E2E Tests (10%)**: Test complete user workflows

## Test Structure

### Unit Tests

Test individual components and functions in isolation.

```typescript
// Example component test
import { render, screen } from '../test-utils/test-utils';
import Button from '../components/Button';

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button title="Click me" />);
    expect(screen.getByText('Click me')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    render(<Button title="Click me" onPress={onPress} />);
    fireEvent.press(screen.getByText('Click me'));
    expect(onPress).toHaveBeenCalled();
  });
});
```

### Integration Tests

Test how components work together.

```typescript
// Example integration test
describe('Login Flow', () => {
  it('should login user with valid credentials', async () => {
    render(<LoginScreen />);

    fireEvent.changeText(screen.getByTestId('email-input'), 'test@example.com');
    fireEvent.changeText(screen.getByTestId('password-input'), 'password123');
    fireEvent.press(screen.getByTestId('login-button'));

    await waitFor(() => {
      expect(screen.getByText('Welcome!')).toBeTruthy();
    });
  });
});
```

## Test Utilities

### Custom Render Function

```typescript
// src/test-utils/test-utils.tsx
import React from 'react';
import { render, RenderOptions } from '@testing-library/react-native';
import { NavigationContainer } from '@react-navigation/native';

const AllTheProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <NavigationContainer>
      {children}
    </NavigationContainer>
  );
};

const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => render(ui, { wrapper: AllTheProviders, ...options });

export * from '@testing-library/react-native';
export { customRender as render };
```

### Mock Utilities

```typescript
// Mock navigation
export const mockNavigation = {
  navigate: jest.fn(),
  goBack: jest.fn(),
  dispatch: jest.fn(),
};

// Mock API responses
export const mockApiResponse = (data: any) => {
  return Promise.resolve({data});
};
```

## Testing Commands

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test Button.test.tsx

# Run tests matching pattern
npm test -- --testNamePattern="login"
```

## Best Practices

### Test Organization

- Group related tests in `describe` blocks
- Use descriptive test names
- Follow the AAA pattern (Arrange, Act, Assert)

### Mocking

- Mock external dependencies
- Use factory functions for test data
- Reset mocks between tests

### Assertions

- Use specific matchers for better error messages
- Test user-visible behavior, not implementation details
- Include edge cases and error scenarios

### Coverage Goals

- Maintain 80%+ code coverage
- Focus on critical business logic
- Don't test third-party libraries
