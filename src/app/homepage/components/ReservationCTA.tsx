'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface ReservationCTAProps {
  className?: string;
}

const ReservationCTA = ({ className = '' }: ReservationCTAProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  return (
    <section className={`py-20 bg-gradient-to-br from-primary to-primary/80 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground">
          {/* Icon */}
          <div className="w-20 h-20 mx-auto mb-6 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Icon name="CalendarDaysIcon" size={40} variant="outline" />
          </div>

          {/* Heading */}
          <h2 className="font-accent text-4xl md:text-5xl mb-4">
            Valuta una Possibile Soluzione
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90">
            Evaluate a Possible Solution for Your Restaurant
          </p>

          {/* Description */}
          <p className="text-lg mb-10 text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed">
            Questo modulo dimostrativo mostra come i tuoi clienti potrebbero prenotare online. 
            Un sistema semplice e intuitivo per gestire le prenotazioni del tuo ristorante.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/reservations"
              className="group px-10 py-5 bg-white text-primary font-headline font-semibold text-lg rounded-sm hover:bg-opacity-95 transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center gap-3"
            >
              <span>Richiedi una Demo</span>
              <Icon
                name="ArrowRightIcon"
                size={20}
                variant="outline"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/menu"
              className="px-10 py-5 bg-white/10 backdrop-blur-sm text-primary-foreground font-headline font-semibold text-lg rounded-sm hover:bg-white/20 transition-all duration-300 border-2 border-white/30"
            >
              Vedi Esempio Menu
            </Link>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mt-16 text-left">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Icon name="ClockIcon" size={24} variant="outline" />
                </div>
              </div>
              <div>
                <h3 className="font-headline text-lg mb-2">Conferma Immediata</h3>
                <p className="text-sm text-primary-foreground/70">
                  Ricevi conferma entro 24 ore via email
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Icon name="UserGroupIcon" size={24} variant="outline" />
                </div>
              </div>
              <div>
                <h3 className="font-headline text-lg mb-2">Tavoli per Gruppi</h3>
                <p className="text-sm text-primary-foreground/70">
                  Perfetto per famiglie e occasioni speciali
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Icon name="SparklesIcon" size={24} variant="outline" />
                </div>
              </div>
              <div>
                <h3 className="font-headline text-lg mb-2">Richieste Speciali</h3>
                <p className="text-sm text-primary-foreground/70">
                  Diete speciali e allergie gestite con cura
                </p>
              </div>
            </div>
          </div>

          {/* Urgency Indicator */}
          {isHydrated && (
            <div className="mt-12 inline-flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full">
              <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
              <span className="text-sm font-body">
                Esempio di indicatore di disponibilità limitata
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ReservationCTA;