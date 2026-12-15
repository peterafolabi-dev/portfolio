// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import Header from '../src/components/Header';

afterEach(cleanup);

describe('mobile navigation', () => {
  it('opens by pointer, focuses the first link, and reports its expanded state', () => {
    render(<Header />);
    const button = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(button);

    const menu = document.getElementById('mobile-menu')!;
    const firstLink = within(menu).getByRole('link', { name: 'Work' });
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(menu.hasAttribute('inert')).toBe(false);
    expect(document.activeElement).toBe(firstLink);
  });

  it('closes on Escape, removes links from interaction, and returns focus to the trigger', () => {
    render(<Header />);
    const button = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(button);
    const menu = document.getElementById('mobile-menu')!;

    fireEvent.keyDown(window, { key: 'Escape' });

    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(menu.hasAttribute('inert')).toBe(true);
    expect(document.activeElement).toBe(button);
  });

  it('closes when the menu trigger is clicked a second time', () => {
    render(<Header />);
    const button = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(button);
    fireEvent.click(screen.getByRole('button', { name: 'Close menu' }));

    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.getElementById('mobile-menu')!.hasAttribute('inert')).toBe(true);
  });
});
