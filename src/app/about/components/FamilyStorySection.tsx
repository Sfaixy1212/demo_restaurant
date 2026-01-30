import AppImage from '@/components/ui/AppImage';

interface FamilyMember {
  id: number;
  name: string;
  role: string;
  generation: string;
  story: string;
  image: string;
  alt: string;
  signature_dish: string;
}

const FamilyStorySection = () => {
  const familyMembers: FamilyMember[] = [
  {
    id: 1,
    name: "Prima Generazione",
    role: "Fondatore/Fondatrice",
    generation: "Esempio - Anni '50",
    story: "Questo è un esempio di come raccontare le origini di un ristorante tradizionale. La prima generazione rappresenta le radici, le ricette tramandate, e la passione per la cucina autentica che ha dato vita all'attività. Qui si può narrare l'inizio del percorso culinario e i valori fondanti.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ab4ee5da-1767979824154.png",
    alt: "Elderly Italian woman with silver hair in traditional white apron kneading bread dough in rustic kitchen with warm natural lighting",
    signature_dish: "Piatto Tradizionale (Esempio)"
  },
  {
    id: 2,
    name: "Seconda Generazione",
    role: "Chef Patron",
    generation: "Esempio - Anni '80",
    story: "Esempio di narrazione per la seconda generazione che porta avanti la tradizione familiare. Qui si può raccontare come l'esperienza e la formazione professionale si uniscono al rispetto delle ricette tradizionali, creando un ponte tra passato e presente nella cucina del ristorante.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_158585551-1763292628455.png",
    alt: "Middle-aged Italian chef in white uniform with salt and pepper beard smiling warmly in professional kitchen with copper pots in background",
    signature_dish: "Specialità Regionale (Esempio)"
  },
  {
    id: 3,
    name: "Terza Generazione",
    role: "Sous Chef",
    generation: "Esempio - Anni 2000",
    story: "Esempio di presentazione per la nuova generazione che rappresenta il futuro del ristorante. Qui si può evidenziare come innovazione e tradizione si fondono, mantenendo viva l'eredità culinaria mentre si guarda al futuro con tecniche moderne e creatività.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1bd997a40-1767543559480.png",
    alt: "Young woman chef with dark hair in chef whites carefully decorating traditional Italian pastries in modern bakery kitchen",
    signature_dish: "Piatto Signature (Esempio)"
  }];


  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-accent text-4xl md:text-5xl text-primary mb-4">
            Esempio: Generazioni di Passione
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Layout dimostrativo per presentare la storia multigenerazionale di un ristorante tradizionale
          </p>
        </div>

        <div className="space-y-24">
          {familyMembers.map((member, index) =>
          <div
            key={member.id}
            className={`flex flex-col ${
            index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-12 items-center`
            }>

              <div className="w-full lg:w-1/2">
                <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-card">
                  <AppImage
                  src={member.image}
                  alt={member.alt}
                  fill
                  className="object-cover" />

                </div>
              </div>

              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <p className="font-body text-sm text-accent font-semibold tracking-wide uppercase mb-2">
                    {member.generation}
                  </p>
                  <h3 className="font-headline text-3xl md:text-4xl text-foreground mb-2">
                    {member.name}
                  </h3>
                  <p className="font-body text-lg text-secondary font-medium">
                    {member.role}
                  </p>
                </div>

                <p className="font-body text-base md:text-lg text-foreground/80 leading-relaxed">
                  {member.story}
                </p>

                <div className="pt-4 border-t border-border">
                  <p className="font-body text-sm text-muted-foreground mb-1">
                    Piatto Signature
                  </p>
                  <p className="font-headline text-xl text-primary">
                    {member.signature_dish}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default FamilyStorySection;