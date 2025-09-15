import React from 'react';
import {render, screen, fireEvent} from '../../test-utils/test-utils';
import Button from '../common/Button';

describe('Button', () => {
  it('renders with correct title', () => {
    render(<Button title="Test Button" onPress={jest.fn()} />);
    expect(screen.getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const onPress = jest.fn();
    render(
      <Button title="Test Button" onPress={onPress} testID="test-button" />,
    );

    fireEvent.press(screen.getByTestId('test-button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('renders with different variants', () => {
    const {rerender} = render(
      <Button
        title="Primary"
        onPress={jest.fn()}
        variant="primary"
        testID="primary-btn"
      />,
    );
    expect(screen.getByTestId('primary-btn')).toBeTruthy();

    rerender(
      <Button
        title="Secondary"
        onPress={jest.fn()}
        variant="secondary"
        testID="secondary-btn"
      />,
    );
    expect(screen.getByTestId('secondary-btn')).toBeTruthy();

    rerender(
      <Button
        title="Outline"
        onPress={jest.fn()}
        variant="outline"
        testID="outline-btn"
      />,
    );
    expect(screen.getByTestId('outline-btn')).toBeTruthy();
  });

  it('is disabled when disabled prop is true', () => {
    const onPress = jest.fn();
    render(
      <Button
        title="Disabled Button"
        onPress={onPress}
        disabled={true}
        testID="disabled-btn"
      />,
    );

    const button = screen.getByTestId('disabled-btn');
    fireEvent.press(button);

    // onPress should not be called when button is disabled
    expect(onPress).not.toHaveBeenCalled();
  });

  it('renders with different sizes', () => {
    const {rerender} = render(
      <Button
        title="Small"
        onPress={jest.fn()}
        size="small"
        testID="small-btn"
      />,
    );
    expect(screen.getByTestId('small-btn')).toBeTruthy();

    rerender(
      <Button
        title="Medium"
        onPress={jest.fn()}
        size="medium"
        testID="medium-btn"
      />,
    );
    expect(screen.getByTestId('medium-btn')).toBeTruthy();

    rerender(
      <Button
        title="Large"
        onPress={jest.fn()}
        size="large"
        testID="large-btn"
      />,
    );
    expect(screen.getByTestId('large-btn')).toBeTruthy();
  });
});
