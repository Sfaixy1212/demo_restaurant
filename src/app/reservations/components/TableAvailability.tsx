'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface TimeSlot {
  time: string;
  available: number;
  total: number;
}

interface TableAvailabilityProps {
  selectedDate: string;
  selectedGuests: number;
}

const TableAvailability = ({ selectedDate, selectedGuests }: TableAvailabilityProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [availability, setAvailability] = useState<TimeSlot[]>([]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated && selectedDate) {
      const mockAvailability: TimeSlot[] = [
        { time: '12:00', available: 8, total: 12 },
        { time: '12:30', available: 6, total: 12 },
        { time: '13:00', available: 4, total: 12 },
        { time: '13:30', available: 7, total: 12 },
        { time: '14:00', available: 10, total: 12 },
        { time: '19:00', available: 3, total: 15 },
        { time: '19:30', available: 2, total: 15 },
        { time: '20:00', available: 1, total: 15 },
        { time: '20:30', available: 5, total: 15 },
        { time: '21:00', available: 8, total: 15 },
        { time: '21:30', available: 11, total: 15 },
        { time: '22:00', available: 13, total: 15 },
      ];
      setAvailability(mockAvailability);
    }
  }, [isHydrated, selectedDate]);

  const getAvailabilityStatus = (available: number, total: number) => {
    const percentage = (available / total) * 100;
    if (percentage > 60) return { label: 'Alta Disponibilità', color: 'text-success', icon: 'CheckCircleIcon' };
    if (percentage > 30) return { label: 'Disponibilità Limitata', color: 'text-warning', icon: 'ExclamationTriangleIcon' };
    if (percentage > 0) return { label: 'Pochi Tavoli', color: 'text-error', icon: 'ExclamationCircleIcon' };
    return { label: 'Non Disponibile', color: 'text-muted-foreground', icon: 'XCircleIcon' };
  };

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-lg shadow-card p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-muted rounded w-1/2" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-20 bg-muted rounded" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!selectedDate) {
    return (
      <div className="bg-card rounded-lg shadow-card p-8 text-center">
        <Icon name="CalendarIcon" size={48} className="mx-auto text-muted-foreground mb-4" />
        <p className="text-muted-foreground font-body">
          Seleziona una data per visualizzare la disponibilità dei tavoli
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg shadow-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-headline font-semibold text-foreground">
          Disponibilità Tavoli
        </h3>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="UserGroupIcon" size={18} />
          <span>{selectedGuests} {selectedGuests === 1 ? 'Ospite' : 'Ospiti'}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {availability.map((slot) => {
          const status = getAvailabilityStatus(slot.available, slot.total);
          const isAvailable = slot.available > 0;

          return (
            <div
              key={slot.time}
              className={`p-4 rounded-sm border ${
                isAvailable
                  ? 'border-border bg-background hover:border-primary cursor-pointer' :'border-border bg-muted cursor-not-allowed opacity-60'
              } transition-all duration-300`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg font-headline font-semibold text-foreground">
                  {slot.time}
                </span>
                <Icon
                  name={status.icon as any}
                  size={20}
                  className={status.color}
                />
              </div>
              <div className="space-y-1">
                <p className={`text-xs font-body ${status.color}`}>
                  {status.label}
                </p>
                <p className="text-xs text-muted-foreground">
                  {slot.available}/{slot.total} tavoli
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-background rounded-sm border border-border">
        <div className="flex items-start space-x-3">
          <Icon name="InformationCircleIcon" size={20} className="text-primary flex-shrink-0 mt-0.5" />
          <div className="text-sm text-muted-foreground space-y-1">
            <p>La disponibilità è aggiornata in tempo reale.</p>
            <p>Per gruppi superiori a 8 persone, vi preghiamo di contattarci direttamente.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableAvailability;