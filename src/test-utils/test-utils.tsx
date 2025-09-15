import React from 'react';
import {render, RenderOptions} from '@testing-library/react-native';

// Create a custom render function that includes providers
const customRender = (
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => render(ui, options);

// Re-export everything
export * from '@testing-library/react-native';

// Override render method
export {customRender as render};
