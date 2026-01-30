import Icon from '@/components/ui/AppIcon';

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: 'PhoneIcon',
      label: 'Telefono',
      value: '+39 080 123 4567',
      subtext: 'Lun-Dom: 12:00 - 23:00',
    },
    {
      icon: 'EnvelopeIcon',
      label: 'Email',
      value: 'info@demorestaurant.it',
      subtext: 'Risposta entro 24 ore',
    },
    {
      icon: 'MapPinIcon',
      label: 'Indirizzo',
      value: 'Via Sparano 123, 70121 Bari',
      subtext: 'Centro Storico',
    },
  ];

  return (
    <div className="bg-card rounded-lg shadow-card p-6 space-y-6">
      <h3 className="text-xl font-headline font-semibold text-foreground">
        Informazioni di Contatto
      </h3>

      <div className="space-y-4">
        {contactDetails.map((detail, index) => (
          <div key={index} className="flex items-start space-x-4 p-4 bg-background rounded-sm border border-border hover:border-primary transition-all duration-300">
            <div className="flex-shrink-0 w-10 h-10 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
              <Icon name={detail.icon as any} size={20} className="text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-1">{detail.label}</p>
              <p className="text-sm font-semibold text-foreground mb-1">{detail.value}</p>
              <p className="text-xs text-muted-foreground">{detail.subtext}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-border">
        <h4 className="text-sm font-headline font-semibold text-foreground mb-3">
          Orari di Apertura
        </h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Lunedì - Venerdì</span>
            <span className="font-semibold text-foreground">12:00 - 15:00, 19:00 - 23:00</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Sabato - Domenica</span>
            <span className="font-semibold text-foreground">12:00 - 23:00</span>
          </div>
        </div>
      </div>

      <div className="bg-warning bg-opacity-10 border border-warning rounded-sm p-4">
        <div className="flex items-start space-x-3">
          <Icon name="InformationCircleIcon" size={20} className="text-warning flex-shrink-0 mt-0.5" />
          <p className="text-sm text-foreground">
            Per gruppi superiori a 8 persone o eventi speciali, vi preghiamo di contattarci direttamente per una consulenza personalizzata.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;