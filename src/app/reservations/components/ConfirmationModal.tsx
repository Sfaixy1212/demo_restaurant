'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ReservationDetails {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  tablePreference: string;
  dietaryRestrictions: string;
  specialRequests: string;
}

interface ConfirmationModalProps {
  isOpen: boolean;
  reservationDetails: ReservationDetails;
  onClose: () => void;
}

const ConfirmationModal = ({ isOpen, reservationDetails, onClose }: ConfirmationModalProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [showCalendarOptions, setShowCalendarOptions] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isOpen && isHydrated) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, isHydrated]);

  if (!isHydrated || !isOpen) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const confirmationNumber = `ILR${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

  const occasionLabels: { [key: string]: string } = {
    birthday: 'Compleanno',
    anniversary: 'Anniversario',
    business: 'Pranzo di Lavoro',
    romantic: 'Cena Romantica',
    celebration: 'Celebrazione',
    other: 'Altro',
  };

  const tableLabels: { [key: string]: string } = {
    window: 'Vicino alla Finestra',
    quiet: 'Zona Tranquilla',
    outdoor: 'All\'Aperto',
    private: 'Sala Privata',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground bg-opacity-50 backdrop-blur-sm">
      <div className="bg-card rounded-lg shadow-card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-primary text-primary-foreground p-6 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Icon name="CheckCircleIcon" size={32} variant="solid" />
              <div>
                <h2 className="text-2xl font-headline font-semibold">
                  Prenotazione Confermata!
                </h2>
                <p className="text-sm opacity-90 mt-1">
                  Numero Conferma: {confirmationNumber}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-primary-foreground hover:bg-opacity-20 rounded-full transition-all duration-300"
              aria-label="Chiudi"
            >
              <Icon name="XMarkIcon" size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Success Message */}
          <div className="bg-success bg-opacity-10 border border-success rounded-sm p-4">
            <div className="flex items-start space-x-3">
              <Icon name="EnvelopeIcon" size={20} className="text-success flex-shrink-0 mt-0.5" />
              <div className="text-sm text-foreground">
                <p className="font-semibold mb-1">Email di Conferma Inviata</p>
                <p className="text-muted-foreground">
                  Abbiamo inviato i dettagli della prenotazione a <span className="font-semibold">{reservationDetails.email}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Reservation Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-headline font-semibold text-foreground border-b border-border pb-2">
              Dettagli Prenotazione
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <Icon name="UserIcon" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Nome</p>
                  <p className="text-sm font-semibold text-foreground">{reservationDetails.name}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Icon name="CalendarIcon" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Data</p>
                  <p className="text-sm font-semibold text-foreground capitalize">
                    {formatDate(reservationDetails.date)}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Icon name="ClockIcon" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Orario</p>
                  <p className="text-sm font-semibold text-foreground">{reservationDetails.time}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Icon name="UserGroupIcon" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Ospiti</p>
                  <p className="text-sm font-semibold text-foreground">
                    {reservationDetails.guests} {reservationDetails.guests === 1 ? 'Persona' : 'Persone'}
                  </p>
                </div>
              </div>

              {reservationDetails.occasion && (
                <div className="flex items-start space-x-3">
                  <Icon name="SparklesIcon" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Occasione</p>
                    <p className="text-sm font-semibold text-foreground">
                      {occasionLabels[reservationDetails.occasion] || reservationDetails.occasion}
                    </p>
                  </div>
                </div>
              )}

              {reservationDetails.tablePreference && (
                <div className="flex items-start space-x-3">
                  <Icon name="MapPinIcon" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-muted-foreground">Preferenza Tavolo</p>
                    <p className="text-sm font-semibold text-foreground">
                      {tableLabels[reservationDetails.tablePreference] || reservationDetails.tablePreference}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {reservationDetails.dietaryRestrictions && (
              <div className="flex items-start space-x-3 pt-2">
                <Icon name="ShieldCheckIcon" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground mb-1">Restrizioni Alimentari</p>
                  <p className="text-sm text-foreground">{reservationDetails.dietaryRestrictions}</p>
                </div>
              </div>
            )}

            {reservationDetails.specialRequests && (
              <div className="flex items-start space-x-3 pt-2">
                <Icon name="ChatBubbleLeftRightIcon" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground mb-1">Richieste Speciali</p>
                  <p className="text-sm text-foreground">{reservationDetails.specialRequests}</p>
                </div>
              </div>
            )}
          </div>

          {/* Calendar Integration */}
          <div className="space-y-3">
            <h3 className="text-lg font-headline font-semibold text-foreground border-b border-border pb-2">
              Aggiungi al Calendario
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setShowCalendarOptions(!showCalendarOptions)}
                className="flex items-center justify-center space-x-2 px-4 py-3 bg-background border border-border rounded-sm hover:border-primary transition-all duration-300"
              >
                <Icon name="CalendarDaysIcon" size={20} className="text-primary" />
                <span className="text-sm font-body text-foreground">Google Calendar</span>
              </button>
              <button
                onClick={() => setShowCalendarOptions(!showCalendarOptions)}
                className="flex items-center justify-center space-x-2 px-4 py-3 bg-background border border-border rounded-sm hover:border-primary transition-all duration-300"
              >
                <Icon name="CalendarDaysIcon" size={20} className="text-primary" />
                <span className="text-sm font-body text-foreground">Apple Calendar</span>
              </button>
            </div>
          </div>

          {/* Important Information */}
          <div className="bg-warning bg-opacity-10 border border-warning rounded-sm p-4">
            <div className="flex items-start space-x-3">
              <Icon name="InformationCircleIcon" size={20} className="text-warning flex-shrink-0 mt-0.5" />
              <div className="text-sm text-foreground space-y-2">
                <p className="font-semibold">Informazioni Importanti:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Vi preghiamo di arrivare 10 minuti prima dell\'orario prenotato</li>
                  <li>Il tavolo sarà riservato per 15 minuti dall\'orario prenotato</li>
                  <li>Per modifiche o cancellazioni, contattaci almeno 24 ore prima</li>
                  <li>Riceverai un SMS di promemoria 24 ore prima della prenotazione</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-background rounded-sm border border-border p-4">
            <h4 className="text-sm font-headline font-semibold text-foreground mb-3">
              Hai bisogno di assistenza?
            </h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="PhoneIcon" size={16} className="text-primary" />
                <span>+39 080 123 4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="EnvelopeIcon" size={16} className="text-primary" />
                <span>info@ilpanelerose.it</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-muted rounded-b-lg border-t border-border">
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-primary text-primary-foreground font-headline font-semibold rounded-sm hover:bg-opacity-90 transition-all duration-300 shadow-subtle"
          >
            Chiudi
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;