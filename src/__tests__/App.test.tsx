import React from 'react';
import {render, screen} from '../test-utils/test-utils';
import App from '../App';

describe('App', () => {
  it('renders the dashboard correctly', () => {
    render(<App />);

    // Check if the dashboard title is rendered
    expect(screen.getByText('ESD CRM Dashboard')).toBeTruthy();
    expect(screen.getByText('Welcome to your CRM dashboard')).toBeTruthy();
  });

  it('displays the stats cards', () => {
    render(<App />);

    // Check if stats are displayed
    expect(screen.getByText('Active Leads')).toBeTruthy();
    expect(screen.getByText('Customers')).toBeTruthy();
    expect(screen.getByText('Tasks Today')).toBeTruthy();
  });

  it('displays action buttons', () => {
    render(<App />);

    // Check if action buttons are rendered
    expect(screen.getByTestId('add-lead-button')).toBeTruthy();
    expect(screen.getByTestId('view-customers-button')).toBeTruthy();
    expect(screen.getByTestId('my-tasks-button')).toBeTruthy();
  });
});
