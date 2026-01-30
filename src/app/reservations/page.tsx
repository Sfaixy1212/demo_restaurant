import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ReservationsInteractive from './components/ReservationsInteractive';
import Icon from '@/components/ui/AppIcon';

export const metadata: Metadata = {
  title: 'Esempio Prenotazioni - Demo Ristorante',
  description: 'Modulo dimostrativo per prenotazioni online. Esempio di sistema di booking per ristoranti con gestione disponibilità, preferenze tavolo e richieste speciali.',
};

export default function ReservationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-primary-foreground bg-opacity-20 rounded-full flex items-center justify-center">
                  <Icon name="CalendarDaysIcon" size={32} variant="solid" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-semibold">
                Modulo Dimostrativo
              </h1>
              <p className="text-lg md:text-xl font-body opacity-90 max-w-2xl mx-auto">
                Esempio di sistema di prenotazione online per ristoranti. Compila il modulo per vedere come funziona.
              </p>
              <div className="flex flex-wrap justify-center gap-6 pt-4">
                <div className="flex items-center space-x-2">
                  <Icon name="CheckCircleIcon" size={20} variant="solid" />
                  <span className="text-sm font-body">Conferma Immediata</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="ClockIcon" size={20} variant="solid" />
                  <span className="text-sm font-body">Disponibilità in Tempo Reale</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="ShieldCheckIcon" size={20} variant="solid" />
                  <span className="text-sm font-body">Prenotazione Sicura</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <ReservationsInteractive />
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-headline font-semibold text-center text-foreground mb-12">
                Vantaggi del Sistema (Esempio)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-card rounded-lg shadow-card p-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto">
                    <Icon name="SparklesIcon" size={32} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-headline font-semibold text-foreground">
                    Esperienza Personalizzata (Demo)
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Esempio di come gestire preferenze e richieste speciali dei clienti attraverso il sistema di prenotazione online.
                  </p>
                </div>

                <div className="bg-card rounded-lg shadow-card p-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center mx-auto">
                    <Icon name="UserGroupIcon" size={32} className="text-secondary" />
                  </div>
                  <h3 className="text-xl font-headline font-semibold text-foreground">
                    Gestione Tavoli (Demo)
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Sistema dimostrativo per la gestione di diverse tipologie di tavoli e occasioni speciali.
                  </p>
                </div>

                <div className="bg-card rounded-lg shadow-card p-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-accent bg-opacity-10 rounded-full flex items-center justify-center mx-auto">
                    <Icon name="BellAlertIcon" size={32} className="text-accent" />
                  </div>
                  <h3 className="text-xl font-headline font-semibold text-foreground">
                    Notifiche Automatiche (Demo)
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Esempio di sistema di conferme e promemoria automatici per le prenotazioni.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-headline font-semibold text-center text-foreground mb-12">
                Domande Frequenti (Esempio)
              </h2>
              <div className="space-y-6">
                <div className="bg-card rounded-lg shadow-card p-6">
                  <h3 className="text-lg font-headline font-semibold text-foreground mb-3 flex items-center">
                    <Icon name="QuestionMarkCircleIcon" size={24} className="text-primary mr-3" />
                    Come funziona il sistema di prenotazione?
                  </h3>
                  <p className="text-sm text-muted-foreground pl-9">
                    Questo è un esempio dimostrativo di sistema di prenotazione online. In un sito reale, i clienti potrebbero modificare o cancellare prenotazioni fino a 24 ore prima dell'orario prenotato.
                  </p>
                </div>

                <div className="bg-card rounded-lg shadow-card p-6">
                  <h3 className="text-lg font-headline font-semibold text-foreground mb-3 flex items-center">
                    <Icon name="QuestionMarkCircleIcon" size={24} className="text-primary mr-3" />
                    Quanto anticipo serve per prenotare?
                  </h3>
                  <p className="text-sm text-muted-foreground pl-9">
                    Esempio: si consiglia di prenotare almeno 2-3 giorni in anticipo, specialmente per il weekend. Per gruppi numerosi, è preferibile prenotare con maggiore anticipo.
                  </p>
                </div>

                <div className="bg-card rounded-lg shadow-card p-6">
                  <h3 className="text-lg font-headline font-semibold text-foreground mb-3 flex items-center">
                    <Icon name="QuestionMarkCircleIcon" size={24} className="text-primary mr-3" />
                    Si accettano gruppi numerosi?
                  </h3>
                  <p className="text-sm text-muted-foreground pl-9">
                    Esempio di gestione gruppi: per gruppi superiori a 8 persone, il sistema potrebbe richiedere un contatto diretto per organizzare al meglio l'esperienza.
                  </p>
                </div>

                <div className="bg-card rounded-lg shadow-card p-6">
                  <h3 className="text-lg font-headline font-semibold text-foreground mb-3 flex items-center">
                    <Icon name="QuestionMarkCircleIcon" size={24} className="text-primary mr-3" />
                    Come si gestiscono allergie e intolleranze?
                  </h3>
                  <p className="text-sm text-muted-foreground pl-9">
                    Esempio: il sistema permette di indicare esigenze alimentari nel modulo di prenotazione, così lo chef può preparare piatti adatti.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-secondary text-secondary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-headline font-semibold">
                Hai Domande su Questa Demo?
              </h2>
              <p className="text-lg font-body opacity-90">
                Questo è un modulo dimostrativo. In un sito reale, qui ci sarebbero i contatti effettivi del ristorante.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <a
                  href="#"
                  className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-secondary-foreground text-secondary font-headline font-semibold rounded-sm hover:bg-opacity-90 transition-all duration-300 shadow-subtle"
                >
                  <Icon name="PhoneIcon" size={20} />
                  <span>Contatto Demo</span>
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-transparent border-2 border-secondary-foreground text-secondary-foreground font-headline font-semibold rounded-sm hover:bg-secondary-foreground hover:text-secondary transition-all duration-300"
                >
                  <Icon name="EnvelopeIcon" size={20} />
                  <span>Email Demo</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <div className="flex justify-center space-x-6">
              <a href="/homepage" className="hover:text-primary transition-colors duration-300">Home</a>
              <a href="/about" className="hover:text-primary transition-colors duration-300">Chi Siamo</a>
              <a href="/menu" className="hover:text-primary transition-colors duration-300">Menu</a>
              <a href="/reservations" className="hover:text-primary transition-colors duration-300">Contatti</a>
            </div>
            <p className="text-sm opacity-80">
              &copy; {new Date().getFullYear()} Ristorante Tradizione Pugliese – Demo. Sito dimostrativo.
            </p>
            <p className="text-xs opacity-60 mt-2">
              Questo sito è una demo realizzata a scopo illustrativo.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}