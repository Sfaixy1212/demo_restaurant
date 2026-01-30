'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FormData {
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

interface FormErrors {
  [key: string]: string;
}

interface ReservationFormProps {
  onSubmit: (data: FormData) => void;
}

const ReservationForm = ({ onSubmit }: ReservationFormProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    occasion: '',
    tablePreference: '',
    dietaryRestrictions: '',
    specialRequests: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const occasions = [
    { value: '', label: 'Seleziona Occasione' },
    { value: 'birthday', label: 'Compleanno' },
    { value: 'anniversary', label: 'Anniversario' },
    { value: 'business', label: 'Pranzo di Lavoro' },
    { value: 'romantic', label: 'Cena Romantica' },
    { value: 'celebration', label: 'Celebrazione' },
    { value: 'other', label: 'Altro' },
  ];

  const tablePreferences = [
    { value: '', label: 'Nessuna Preferenza' },
    { value: 'window', label: 'Vicino alla Finestra' },
    { value: 'quiet', label: 'Zona Tranquilla' },
    { value: 'outdoor', label: 'All\'Aperto' },
    { value: 'private', label: 'Sala Privata' },
  ];

  const timeSlots = [
    '12:00', '12:30', '13:00', '13:30', '14:00',
    '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00',
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Il nome è obbligatorio';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'L\'email è obbligatoria';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Inserisci un\'email valida';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Il telefono è obbligatorio';
    } else if (!/^[\d\s+()-]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Inserisci un numero di telefono valido';
    }

    if (!formData.date) {
      newErrors.date = 'La data è obbligatoria';
    }

    if (!formData.time) {
      newErrors.time = 'L\'orario è obbligatorio';
    }

    if (formData.guests < 1 || formData.guests > 20) {
      newErrors.guests = 'Il numero di ospiti deve essere tra 1 e 20';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      setTimeout(() => {
        onSubmit(formData);
        setIsSubmitting(false);
      }, 1500);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) || 0 : value,
    }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  if (!isHydrated) {
    return (
      <div className="bg-card rounded-lg shadow-card p-8">
        <div className="animate-pulse space-y-6">
          <div className="h-12 bg-muted rounded" />
          <div className="h-12 bg-muted rounded" />
          <div className="h-12 bg-muted rounded" />
          <div className="h-12 bg-muted rounded" />
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-lg shadow-card p-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-headline font-semibold text-foreground mb-2">
            Nome Completo *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-sm border ${
              errors.name ? 'border-error' : 'border-border'
            } bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300`}
            placeholder="Mario Rossi"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-error flex items-center">
              <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-headline font-semibold text-foreground mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-sm border ${
              errors.email ? 'border-error' : 'border-border'
            } bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300`}
            placeholder="mario.rossi@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-error flex items-center">
              <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-sm font-headline font-semibold text-foreground mb-2">
            Telefono *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-sm border ${
              errors.phone ? 'border-error' : 'border-border'
            } bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300`}
            placeholder="+39 123 456 7890"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-error flex items-center">
              <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
              {errors.phone}
            </p>
          )}
        </div>

        {/* Guests */}
        <div>
          <label htmlFor="guests" className="block text-sm font-headline font-semibold text-foreground mb-2">
            Numero di Ospiti *
          </label>
          <input
            type="number"
            id="guests"
            name="guests"
            min="1"
            max="20"
            value={formData.guests}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-sm border ${
              errors.guests ? 'border-error' : 'border-border'
            } bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300`}
          />
          {errors.guests && (
            <p className="mt-1 text-sm text-error flex items-center">
              <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
              {errors.guests}
            </p>
          )}
        </div>

        {/* Date */}
        <div>
          <label htmlFor="date" className="block text-sm font-headline font-semibold text-foreground mb-2">
            Data *
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            className={`w-full px-4 py-3 rounded-sm border ${
              errors.date ? 'border-error' : 'border-border'
            } bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300`}
          />
          {errors.date && (
            <p className="mt-1 text-sm text-error flex items-center">
              <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
              {errors.date}
            </p>
          )}
        </div>

        {/* Time */}
        <div>
          <label htmlFor="time" className="block text-sm font-headline font-semibold text-foreground mb-2">
            Orario *
          </label>
          <select
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-sm border ${
              errors.time ? 'border-error' : 'border-border'
            } bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300`}
          >
            <option value="">Seleziona Orario</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.time && (
            <p className="mt-1 text-sm text-error flex items-center">
              <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
              {errors.time}
            </p>
          )}
        </div>

        {/* Occasion */}
        <div>
          <label htmlFor="occasion" className="block text-sm font-headline font-semibold text-foreground mb-2">
            Occasione
          </label>
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300"
          >
            {occasions.map((occasion) => (
              <option key={occasion.value} value={occasion.value}>
                {occasion.label}
              </option>
            ))}
          </select>
        </div>

        {/* Table Preference */}
        <div>
          <label htmlFor="tablePreference" className="block text-sm font-headline font-semibold text-foreground mb-2">
            Preferenza Tavolo
          </label>
          <select
            id="tablePreference"
            name="tablePreference"
            value={formData.tablePreference}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300"
          >
            {tablePreferences.map((pref) => (
              <option key={pref.value} value={pref.value}>
                {pref.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dietary Restrictions */}
      <div>
        <label htmlFor="dietaryRestrictions" className="block text-sm font-headline font-semibold text-foreground mb-2">
          Restrizioni Alimentari
        </label>
        <input
          type="text"
          id="dietaryRestrictions"
          name="dietaryRestrictions"
          value={formData.dietaryRestrictions}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300"
          placeholder="Es: vegetariano, senza glutine, allergie..."
        />
      </div>

      {/* Special Requests */}
      <div>
        <label htmlFor="specialRequests" className="block text-sm font-headline font-semibold text-foreground mb-2">
          Richieste Speciali
        </label>
        <textarea
          id="specialRequests"
          name="specialRequests"
          value={formData.specialRequests}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 rounded-sm border border-border bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-300 resize-none"
          placeholder="Eventuali richieste particolari per rendere la vostra esperienza ancora più speciale..."
        />
      </div>

      {/* Submit Button */}
      <div className="flex items-center justify-between pt-4">
        <p className="text-sm text-muted-foreground">
          * Campi obbligatori
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-8 py-4 bg-conversion text-conversion-foreground font-headline font-semibold rounded-sm hover:bg-opacity-90 transition-all duration-300 shadow-subtle hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          {isSubmitting ? (
            <>
              <Icon name="ArrowPathIcon" size={20} className="animate-spin" />
              <span>Invio in corso...</span>
            </>
          ) : (
            <>
              <Icon name="CheckCircleIcon" size={20} />
              <span>Conferma Prenotazione</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default ReservationForm;