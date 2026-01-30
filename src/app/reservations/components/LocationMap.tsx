const LocationMap = () => {
  return (
    <div className="bg-card rounded-lg shadow-card overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="text-xl font-headline font-semibold text-foreground">
          Come Raggiungerci
        </h3>
      </div>
      
      <div className="relative w-full h-96">
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Il Pane e le Rose Location"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=41.1171,16.8719&z=15&output=embed"
          className="border-0"
        />
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h4 className="text-sm font-headline font-semibold text-foreground mb-2">
            Parcheggio
          </h4>
          <p className="text-sm text-muted-foreground">
            Parcheggio pubblico disponibile a 200 metri dal ristorante in Via Cognetti. Parcheggio convenzionato con tariffa ridotta per i nostri ospiti.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-headline font-semibold text-foreground mb-2">
            Trasporti Pubblici
          </h4>
          <p className="text-sm text-muted-foreground">
            Fermata autobus linee 12, 20, 53 a 100 metri. Stazione ferroviaria Bari Centrale a 15 minuti a piedi.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-headline font-semibold text-foreground mb-2">
            Punti di Riferimento
          </h4>
          <p className="text-sm text-muted-foreground">
            Nel cuore del centro storico, a 5 minuti a piedi dalla Basilica di San Nicola e dal Teatro Petruzzelli.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LocationMap;