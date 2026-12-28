import React from 'react';
import { render, screen, fireEvent, within, waitFor, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import Preloader from './components/Preloader';
import { PROJECTS, SOCIAL_LINKS } from './data/portfolioData';

beforeAll(() => {
  window.scrollTo = jest.fn();
  Object.assign(navigator, {
    clipboard: {
      writeText: jest.fn().mockResolvedValue(undefined),
    },
  });
  window.matchMedia =
    window.matchMedia ||
    function matchMedia() {
      return {
        matches: true,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      };
    };

  if (!window.IntersectionObserver) {
    window.IntersectionObserver = class IntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

describe('Portfolio App', () => {
  test('renders all homepage sections visibly by default without opacity:0 or lazy project images', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    const h1 = screen.getByRole('heading', { level: 1, name: /Adil Hussain/i });
    expect(h1).toBeInTheDocument();
    expect(h1.innerHTML).not.toMatch(/bg-clip-text|text-transparent|gradient/i);

    ['home', 'about', 'experience', 'skills', 'portfolio', 'contact'].forEach((id) => {
      const section = document.getElementById(id);
      expect(section).toBeInTheDocument();
      expect(section.style.opacity).not.toBe('0');
    });

    const hiddenByInlineOpacity = Array.from(
      container.querySelectorAll('main [style*="opacity: 0"], main [style*="opacity:0"]')
    );
    expect(hiddenByInlineOpacity).toHaveLength(0);

    const portfolioImages = document.querySelectorAll('#portfolio img');
    expect(portfolioImages.length).toBeGreaterThanOrEqual(PROJECTS.length);
    portfolioImages.forEach((img) => {
      expect(img.getAttribute('loading')).not.toBe('lazy');
      expect(img.getAttribute('src')).toBeTruthy();
    });

    expect(document.querySelector('#home figcaption')).toBeNull();
    expect(document.querySelector('footer')).toHaveClass('bg-white');

    const portfolio = within(document.getElementById('portfolio'));
    PROJECTS.forEach((project) => {
      expect(portfolio.getByText(project.title)).toBeInTheDocument();
      if (project.github) {
        const ghLink = document.getElementById(`portfolio-github-link-${project.id}`);
        expect(ghLink).toHaveAttribute('href', project.github);
      }
      if (project.demo) {
        const demoLink = document.getElementById(`portfolio-card-demo-btn-${project.id}`);
        expect(demoLink).toHaveAttribute('href', project.demo);
      }
    });

    // Social & Resume links preserved
    SOCIAL_LINKS.forEach((item) => {
      expect(document.getElementById(`hero-social-${item.id}`)).toHaveAttribute(
        'href',
        item.url
      );
    });
    expect(document.getElementById('nav-resume-btn')).toHaveAttribute(
      'href',
      '/resume10.pdf'
    );
    expect(document.getElementById('hero-resume-btn')).toHaveAttribute(
      'href',
      '/resume10.pdf'
    );
    expect(document.getElementById('contact-resume-btn')).toHaveAttribute(
      'href',
      '/resume10.pdf'
    );
  });

  test('balances unpaired final project and renders fallback when thumbnail fails', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    const portfolio = within(document.getElementById('portfolio'));

    // In All Projects (1 featured + 7 grid items), JobNest spans both columns
    const jobNestCard = portfolio.getByText('JobNest').closest('article');
    expect(jobNestCard.parentElement).toHaveClass('md:col-span-2');

    // In Full Stack (5 items), last unpaired item spans both columns
    fireEvent.click(portfolio.getByRole('tab', { name: /Full Stack/i }));
    const donorsCard = portfolio.getByText('Darun Donors').closest('article');
    expect(donorsCard.parentElement).toHaveClass('md:col-span-2');

    // Simulate image error and confirm graceful fallback renders
    const brokenImg = donorsCard.querySelector('img');
    fireEvent.error(brokenImg);
    expect(within(donorsCard).getByText(/Preview unavailable/i)).toBeInTheDocument();
  });

  test('filters projects and opens project details modal', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    const portfolio = within(document.getElementById('portfolio'));
    fireEvent.click(portfolio.getByRole('tab', { name: /AI, ML & Data Science/i }));
    expect(portfolio.getByText(/CardioAI/i)).toBeInTheDocument();
    expect(portfolio.getByText(/Hik-AI/i)).toBeInTheDocument();
    expect(portfolio.queryByText(/Indoor Management System/i)).not.toBeInTheDocument();

    fireEvent.click(portfolio.getByRole('tab', { name: /All Projects/i }));
    expect(portfolio.getByText(/Indoor Management System/i)).toBeInTheDocument();

    fireEvent.click(portfolio.getByRole('button', { name: /View Details/i }));
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText(/Overview/i)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
  });

  test('verifies contact email copy, form validation, and mobile navigation', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    // Copy work email
    const copyBtn = screen.getByRole('button', {
      name: /Copy Work Email adil@daruntech.com/i,
    });
    fireEvent.click(copyBtn);
    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
        'adil@daruntech.com'
      );
      expect(screen.getByText(/Copied/i)).toBeInTheDocument();
    });

    // Empty form validation
    fireEvent.click(document.getElementById('contact-submit-btn'));
    expect(screen.getByText(/Full name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Phone number is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Email address is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Message is required/i)).toBeInTheDocument();

    // Mobile menu toggle + Escape dismissal
    const toggle = document.getElementById('mobile-menu-toggle-btn');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('mobile-menu')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(toggle).toHaveAttribute('aria-expanded', 'false');
    });
  });

  test('renders dedicated /about route and 404 route', () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/about']}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /Adil Hussain/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Professional Biography/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Back to Home/i)).toBeInTheDocument();
    unmount();

    render(
      <MemoryRouter initialEntries={['/does-not-exist']}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /Page not found/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Return Home/i })).toBeInTheDocument();
  });

  test('renders Preloader, advances progress to 100%, and calls onComplete', () => {
    jest.useFakeTimers();
    try {
      const onComplete = jest.fn();

      render(<Preloader forceShow onComplete={onComplete} />);

      const status = screen.getByRole('status', { name: /Loading Adil Hussain portfolio/i });
      expect(status).toBeInTheDocument();
      expect(screen.getByText(/System Initialization/i)).toBeInTheDocument();
      expect(screen.getByText('0%')).toBeInTheDocument();

      act(() => {
        jest.advanceTimersByTime(1200);
      });

      expect(screen.getByText('100%')).toBeInTheDocument();
      expect(screen.getByText(/System ready/i)).toBeInTheDocument();
      expect(screen.getByText('ONLINE')).toBeInTheDocument();

      act(() => {
        jest.advanceTimersByTime(250);
      });

      expect(onComplete).toHaveBeenCalledTimes(1);
    } finally {
      jest.useRealTimers();
    }
  });

  test('syncs dynamic SEO metadata, canonical URLs, and robots directives per route', () => {
    const { unmount } = render(
      <MemoryRouter initialEntries={['/about']}>
        <App />
      </MemoryRouter>
    );

    expect(document.title).toBe('About Adil Hussain — Software Engineer');
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://www.adilhussa1n.online/about'
    );
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute(
      'content',
      expect.stringContaining('index, follow')
    );
    unmount();

    const { unmount: unmount404 } = render(
      <MemoryRouter initialEntries={['/does-not-exist']}>
        <App />
      </MemoryRouter>
    );

    expect(document.title).toBe('404 — Page Not Found | Adil Hussain');
    expect(document.querySelector('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex, nofollow'
    );
    expect(document.querySelector('link[rel="canonical"]')).toBeNull();
    unmount404();

    expect(document.title).toBe('Adil Hussain — Software Engineer');
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://www.adilhussa1n.online/'
    );
  });
});
