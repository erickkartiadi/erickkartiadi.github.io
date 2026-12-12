import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { render } from './test-utils';

test('presents the portfolio with a clear heading and section navigation', async () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { level: 1, name: 'Software Engineer' })
  ).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Erick' })).toHaveAttribute('href', '#top');
  expect(await screen.findByRole('heading', { name: 'Projects' })).toBeInTheDocument();
  expect(await screen.findByRole('heading', { name: 'Experience' })).toBeInTheDocument();
  expect(screen.getAllByRole('link', { name: /contact me/i })).not.toHaveLength(0);
});

test('exposes and closes the mobile navigation menu', async () => {
  const user = userEvent.setup();
  render(<App />);

  const menuButton = screen.getByRole('button', { name: 'Open menu' });
  expect(menuButton).toHaveAttribute('aria-expanded', 'false');

  await user.click(menuButton);
  expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
    'aria-expanded',
    'true'
  );

  const projectsHeading = await screen.findByRole('heading', { name: 'Projects' });
  const projectLinks = screen.getAllByRole('link', { name: 'Projects' });
  projectLinks[projectLinks.length - 1].focus();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute(
    'aria-expanded',
    'false'
  );
  expect(projectsHeading).toHaveFocus();
});

test('returns focus to the menu button on Escape', async () => {
  const user = userEvent.setup();
  render(<App />);
  const toggle = screen.getByRole('button', { name: 'Open menu' });
  await user.click(toggle);
  await user.tab();
  await user.keyboard('{Escape}');
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(toggle).toHaveFocus();
});

test('offers a public preview and separates featured work from older projects', async () => {
  render(<App />);
  const order = await screen.findByRole('link', { name: 'OrderKita' });
  expect(order).toHaveAttribute('href', 'https://orderkita.vercel.app/');
  expect(screen.getByRole('link', { name: 'Preview dashboard' })).toHaveAttribute(
    'href', screen.getByAltText(/OrderKita/).getAttribute('src')
  );
  expect(screen.getByText('Treloor').closest('section')).toHaveAttribute('id', 'archive');
});
