import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Supplier {
  id: number;
  name: string;
  category: string;
  location: string;
  description: string;
  partnership_years: number;
  image: string;
  alt: string;
  specialty: string;
}

const SuppliersSection = () => {
  const suppliers: Supplier[] = [
  {
    id: 1,
    name: "Frantoio Oleario Benedetto",
    category: "Olio Extra Vergine",
    location: "Andria, Puglia",
    description: "Da quattro generazioni la famiglia Benedetto produce olio extra vergine di oliva di altissima qualità. I loro ulivi secolari danno vita a un olio dal sapore intenso e fruttato, perfetto per esaltare i nostri piatti tradizionali.",
    partnership_years: 35,
    image: "https://images.unsplash.com/photo-1629274128491-36edfdc0d8cb",
    alt: "Glass bottle of golden extra virgin olive oil surrounded by fresh green olives and olive tree branches on rustic wooden table",
    specialty: "Olio DOP Terre di Bari"
  },
  {
    id: 2,
    name: "Caseificio La Murgia",
    category: "Latticini e Formaggi",
    location: "Gioia del Colle, Puglia",
    description: "Il Caseificio La Murgia produce burrata, mozzarella e ricotta fresca ogni giorno utilizzando solo latte di mucche allevate al pascolo. La loro burrata è considerata tra le migliori della Puglia per cremosità e sapore delicato.",
    partnership_years: 28,
    image: "https://images.unsplash.com/photo-1590015115602-37b0f6227b1b",
    alt: "Fresh white burrata cheese on ceramic plate with creamy center visible, surrounded by ripe tomatoes and basil leaves",
    specialty: "Burrata Artigianale"
  },
  {
    id: 3,
    name: "Orto di Nonno Giuseppe",
    category: "Verdure e Ortaggi",
    location: "Bari, Puglia",
    description: "Giuseppe coltiva verdure biologiche seguendo metodi tradizionali tramandati dal nonno. Le sue cime di rapa, pomodori e melanzane sono raccolti al mattino presto e arrivano nella nostra cucina lo stesso giorno, garantendo freschezza assoluta.",
    partnership_years: 22,
    image: "https://images.unsplash.com/photo-1534868234895-c3c2a2aadc2d",
    alt: "Wooden crate filled with fresh organic vegetables including bright red tomatoes, green leafy vegetables, and purple eggplants in morning sunlight",
    specialty: "Cime di Rapa Biologiche"
  },
  {
    id: 4,
    name: "Pastificio Artigianale Rossi",
    category: "Pasta Fresca",
    location: "Bari Vecchia, Puglia",
    description: "Il Pastificio Rossi è famoso per le sue orecchiette fatte a mano seguendo la ricetta tradizionale barese. Ogni giorno producono pasta fresca utilizzando solo semola di grano duro pugliese e acqua di sorgente locale.",
    partnership_years: 40,
    image: "https://images.unsplash.com/photo-1681332915523-1a013997ffe7",
    alt: "Traditional Italian orecchiette pasta shaped by hand on wooden board dusted with flour, showing characteristic ear-like shape",
    specialty: "Orecchiette Fatte a Mano"
  },
  {
    id: 5,
    name: "Pescheria del Porto",
    category: "Pesce Fresco",
    location: "Porto di Bari, Puglia",
    description: "Ogni mattina alle 5:00 selezioniamo personalmente il pesce appena pescato dai pescherecci locali. La Pescheria del Porto garantisce solo pesce dell'Adriatico, pescato con metodi sostenibili che rispettano il mare e le sue risorse.",
    partnership_years: 30,
    image: "https://images.unsplash.com/photo-1560765873-104de74f2939",
    alt: "Fresh Mediterranean fish displayed on ice at market including sea bass and red mullet with silvery scales glistening",
    specialty: "Pesce dell'Adriatico"
  },
  {
    id: 6,
    name: "Cantina Vitivinicola Pugliese",
    category: "Vini Locali",
    location: "Salento, Puglia",
    description: "La Cantina Vitivinicola produce vini autoctoni pugliesi come Primitivo, Negroamaro e Fiano. I loro vigneti sono coltivati con metodi biologici e ogni bottiglia racconta la storia del territorio salentino attraverso sapori intensi e autentici.",
    partnership_years: 25,
    image: "https://images.unsplash.com/photo-1724327839379-a1ec1c5bee47",
    alt: "Rows of dark wine bottles in traditional wine cellar with stone walls and wooden barrels in background, warm ambient lighting",
    specialty: "Primitivo di Manduria DOP"
  }];


  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-accent text-4xl md:text-5xl text-primary mb-4">
            I Nostri Fornitori
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-3xl mx-auto">
            Collaboriamo con produttori locali che condividono la nostra passione per la qualità e il rispetto della tradizione pugliese. Ogni ingrediente racconta una storia di dedizione e amore per la terra.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {suppliers.map((supplier) =>
          <div
            key={supplier.id}
            className="bg-background rounded-lg overflow-hidden shadow-card hover:shadow-lg transition-all duration-300 group">

              <div className="relative h-64 overflow-hidden">
                <AppImage
                src={supplier.image}
                alt={supplier.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500" />

                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full">
                  <p className="font-body text-sm font-semibold">
                    {supplier.partnership_years} anni
                  </p>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start gap-3 mb-3">
                  <Icon
                  name="MapPinIcon"
                  size={20}
                  variant="solid"
                  className="text-secondary flex-shrink-0 mt-1" />

                  <div className="flex-1">
                    <h3 className="font-headline text-xl text-foreground mb-1">
                      {supplier.name}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground">
                      {supplier.location}
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary font-body text-sm font-medium rounded-full">
                    {supplier.category}
                  </span>
                </div>

                <p className="font-body text-sm text-foreground/80 leading-relaxed mb-4">
                  {supplier.description}
                </p>

                <div className="pt-4 border-t border-border">
                  <p className="font-body text-xs text-muted-foreground mb-1">
                    Specialità
                  </p>
                  <p className="font-headline text-base text-primary">
                    {supplier.specialty}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 bg-success/10 text-success px-6 py-4 rounded-lg">
            <Icon name="CheckBadgeIcon" size={28} variant="solid" />
            <p className="font-body text-base font-semibold">
              100% Ingredienti Locali e Sostenibili
            </p>
          </div>
        </div>
      </div>
    </section>);

};

export default SuppliersSection;