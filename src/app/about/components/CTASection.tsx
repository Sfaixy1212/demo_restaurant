import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const CTASection = () => {
  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-accent text-4xl md:text-5xl text-primary-foreground mb-6">
            Vieni a Trovarci
          </h2>
          <p className="font-body text-lg md:text-xl text-primary-foreground/90 leading-relaxed mb-12">
            Lascia che la nostra famiglia ti accolga nella tradizione culinaria pugliese. Prenota il tuo tavolo e vivi un'esperienza autentica dove ogni piatto racconta una storia di passione e amore per la cucina.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/reservations"
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary-foreground text-primary font-headline font-semibold rounded-sm hover:bg-opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <Icon name="CalendarIcon" size={24} variant="outline" />
              <span>Prenota un Tavolo</span>
            </Link>

            <Link
              href="/menu"
              className="inline-flex items-center gap-3 px-8 py-4 bg-transparent text-primary-foreground font-headline font-semibold rounded-sm border-2 border-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300"
            >
              <Icon name="BookOpenIcon" size={24} variant="outline" />
              <span>Scopri il Menu</span>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary-foreground/10 flex items-center justify-center mb-4">
                <Icon
                  name="ClockIcon"
                  size={32}
                  variant="outline"
                  className="text-primary-foreground"
                />
              </div>
              <h3 className="font-headline text-xl text-primary-foreground mb-2">
                Orari di Apertura
              </h3>
              <p className="font-body text-base text-primary-foreground/80">
                Mar-Dom: 12:00 - 15:00<br />
                19:00 - 23:00
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary-foreground/10 flex items-center justify-center mb-4">
                <Icon
                  name="MapPinIcon"
                  size={32}
                  variant="outline"
                  className="text-primary-foreground"
                />
              </div>
              <h3 className="font-headline text-xl text-primary-foreground mb-2">
                Dove Siamo
              </h3>
              <p className="font-body text-base text-primary-foreground/80">
                Via Sparano 45<br />
                70121 Bari, Italia
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary-foreground/10 flex items-center justify-center mb-4">
                <Icon
                  name="PhoneIcon"
                  size={32}
                  variant="outline"
                  className="text-primary-foreground"
                />
              </div>
              <h3 className="font-headline text-xl text-primary-foreground mb-2">
                Contattaci
              </h3>
              <p className="font-body text-base text-primary-foreground/80">
                +39 080 123 4567<br />
                info@ilpanelerose.it
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;