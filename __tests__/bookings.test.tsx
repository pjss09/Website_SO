import { render, screen } from '@testing-library/react';
import BookingsPage from '../src/app/bookings/page';

describe('Bookings page', () => {
  it('renders booking title', () => {
    render(<BookingsPage />);
    expect(screen.getByText(/Book an Appointment/i)).toBeInTheDocument();
  });
});
