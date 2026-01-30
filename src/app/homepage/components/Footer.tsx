'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface FooterProps {
  className?: string;
}

const Footer = ({ className = '' }: FooterProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [currentYear, setCurrentYear] = useState('2026');

  useEffect(() => {
    setIsHydrated(true);
    setCurrentYear(new Date().getFullYear().toString());
  }, []);

  const navigationLinks = [
    { label: 'Home', href: '/homepage' },
    { label: 'Chi Siamo', href: '/about' },
    { label: 'Menu', href: '/menu' },
    { label: 'Prenota', href: '/reservations' },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: 'ShareIcon', href: '#' },
    { name: 'Instagram', icon: 'CameraIcon', href: '#' },
    { name: 'Twitter', icon: 'ChatBubbleLeftIcon', href: '#' },
  ];

  return (
    <footer className={`bg-foreground text-background ${className}`}>
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <svg
                width="40"
                height="40"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="24" cy="24" r="22" fill="#E2725B" opacity="0.2" />
                <path
                  d="M24 8C24 8 16 12 16 20C16 24 18 26 20 28C22 30 24 32 24 36C24 32 26 30 28 28C30 26 32 24 32 20C32 12 24 8 24 8Z"
                  fill="#E2725B"
                />
                <ellipse cx="24" cy="38" rx="8" ry="3" fill="#6B8E23" />
              </svg>
              <div className="flex flex-col">
                <span className="font-accent text-xl text-primary leading-none">
                  Ristorante Tradizione Pugliese
                </span>
                <span className="text-xs text-background/70 font-body tracking-wide">
                  Demo Dimostrativa
                </span>
              </div>
            </div>
            <p className="text-sm text-background/70 font-body leading-relaxed">
              Esempio di sito web per ristoranti tradizionali. Layout professionale e personalizzabile.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-headline text-lg mb-4">Link Rapidi</h3>
            <ul className="space-y-2">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 hover:text-primary transition-colors duration-300 font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-headline text-lg mb-4">Contatti (Esempio)</h3>
            <ul className="space-y-3 text-sm text-background/70 font-body">
              <li className="flex items-start gap-2">
                <Icon name="MapPinIcon" size={16} variant="outline" className="mt-1 flex-shrink-0" />
                <span>Via Esempio, 123<br />70122 Bari, Puglia</span>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="PhoneIcon" size={16} variant="outline" className="flex-shrink-0" />
                <span className="text-background/50">+39 XXX XXX XXXX</span>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="EnvelopeIcon" size={16} variant="outline" className="flex-shrink-0" />
                <span className="text-background/50">info@esempio-demo.it</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-headline text-lg mb-4">Orari (Esempio)</h3>
            <ul className="space-y-2 text-sm text-background/70 font-body">
              <li className="flex justify-between">
                <span>Mar - Dom:</span>
                <span className="font-semibold">12:00 - 23:00</span>
              </li>
              <li className="flex justify-between">
                <span>Lunedì:</span>
                <span className="font-semibold text-error">Chiuso</span>
              </li>
            </ul>
            <div className="mt-6">
              <h4 className="font-headline text-sm mb-3">Social (Esempio)</h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-all duration-300"
                    aria-label={social.name}
                  >
                    <Icon name={social.icon as any} size={20} variant="outline" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/70 font-body">
            <p>
              {isHydrated ? `© ${currentYear}` : '© 2026'} Ristorante Tradizione Pugliese – Demo. Sito dimostrativo.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-primary transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-primary transition-colors duration-300">
                Termini di Servizio
              </Link>
            </div>
          </div>
          
          {/* Mandatory Disclaimer */}
          <div className="mt-6 pt-6 border-t border-background/10">
            <p className="text-center text-xs text-background/60 font-body leading-relaxed max-w-3xl mx-auto">
              <strong>Disclaimer:</strong> Questo sito è una demo dimostrativa realizzata a scopo illustrativo. 
              Non rappresenta il sito ufficiale di alcuna attività reale. Tutti i contenuti, immagini, 
              contatti e informazioni sono puramente esemplificativi.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;