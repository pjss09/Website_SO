import { render, screen } from '@testing-library/react';
import WishlistPage from '../src/app/wishlist/page';

describe('Wishlist page', () => {
  it('renders heading', () => {
    render(<WishlistPage />);
    expect(screen.getByText(/Your Wishlist/i)).toBeInTheDocument();
  });
});
