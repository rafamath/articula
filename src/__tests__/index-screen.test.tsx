// Route tests live here, not in src/app/: every file in src/app/ is treated as a route.
import { render, screen } from '@testing-library/react-native';

import Index from '@/app/index';

describe('<Index /> placeholder screen', () => {
  test('shows the app name as a header for screen readers', async () => {
    await render(<Index />);

    expect(screen.getByRole('header', { name: 'Articula' })).toBeOnTheScreen();
  });
});
