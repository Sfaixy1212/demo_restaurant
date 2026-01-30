'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface HeaderProps {
  className?: string;
}

const Header = ({ className = '' }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { label: 'Home', href: '/homepage' },
    { label: 'Chi Siamo', href: '/about' },
    { label: 'Menu', href: '/menu' },
    { label: 'Prenota', href: '/reservations' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-card shadow-card ${className}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/homepage" className="flex items-center space-x-2 group">
            <div className="relative">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform duration-300 group-hover:scale-105"
              >
                <circle cx="24" cy="24" r="22" fill="#E2725B" opacity="0.1" />
                <path
                  d="M24 8C24 8 16 12 16 20C16 24 18 26 20 28C22 30 24 32 24 36C24 32 26 30 28 28C30 26 32 24 32 20C32 12 24 8 24 8Z"
                  fill="#E2725B"
                />
                <ellipse cx="24" cy="38" rx="8" ry="3" fill="#6B8E23" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-accent text-2xl text-primary leading-none">
                Ristorante Tradizione Pugliese
              </span>
              <span className="text-xs text-muted-foreground font-body tracking-wide">
                Demo Dimostrativa
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-headline text-base text-foreground hover:text-primary transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href="/reservations"
              className="px-6 py-3 bg-conversion text-conversion-foreground font-headline font-semibold rounded-sm hover:bg-opacity-90 transition-all duration-300 shadow-subtle hover:shadow-md"
            >
              Richiedi Demo
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 text-foreground hover:text-primary transition-colors duration-300"
            aria-label="Toggle menu"
          >
            <Icon
              name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'}
              size={28}
              variant="outline"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-card border-t border-border">
          <nav className="container mx-auto px-4 py-6 flex flex-col space-y-4">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-headline text-lg text-foreground hover:text-primary transition-colors duration-300 py-2"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/reservations"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-6 py-3 bg-conversion text-conversion-foreground font-headline font-semibold rounded-sm text-center hover:bg-opacity-90 transition-all duration-300 shadow-subtle"
            >
              Richiedi Demo
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;