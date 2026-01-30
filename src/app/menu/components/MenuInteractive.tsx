'use client';

import { useState, useCallback } from 'react';
import MenuFilters from './MenuFilters';
import DishCard from './DishCard';

interface FilterState {
  category: string;
  dietary: string[];
  searchQuery: string;
}

interface Dish {
  id: number;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  price: number;
  category: string;
  image: string;
  alt: string;
  dietary: string[];
  ingredients: string[];
  chefNote?: string;
  chefNoteEn?: string;
  wineParings: string[];
  seasonal: boolean;
  origin: string;
}

const MenuInteractive = () => {
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    dietary: [],
    searchQuery: ''
  });

  const dishes: Dish[] = [
  {
    id: 1,
    name: "Orecchiette alle Cime di Rapa",
    nameEn: "Orecchiette with Turnip Greens",
    description: "Pasta fresca fatta in casa con cime di rapa, aglio, acciughe e peperoncino",
    descriptionEn: "Fresh homemade pasta with turnip greens, garlic, anchovies and chili pepper",
    price: 14.50,
    category: "primi",
    image: "https://images.unsplash.com/photo-1723026418724-db829b10f5d0",
    alt: "Bowl of orecchiette pasta with bright green turnip greens, garlic and red chili flakes on white ceramic plate",
    dietary: [],
    ingredients: ["Orecchiette fresche", "Cime di rapa", "Aglio", "Acciughe", "Peperoncino", "Olio extravergine"],
    chefNote: "Ricetta tradizionale pugliese tramandata da generazioni nella nostra famiglia",
    chefNoteEn: "Traditional Apulian recipe passed down through generations in our family",
    wineParings: ["Fiano di Avellino", "Greco di Tufo"],
    seasonal: true,
    origin: "Bari, Puglia"
  },
  {
    id: 2,
    name: "Burrata con Pomodorini",
    nameEn: "Burrata with Cherry Tomatoes",
    description: "Burrata artigianale pugliese servita con pomodorini confit e basilico fresco",
    descriptionEn: "Artisanal Apulian burrata served with confit cherry tomatoes and fresh basil",
    price: 12.00,
    category: "antipasti",
    image: "https://images.unsplash.com/photo-1590015115602-37b0f6227b1b",
    alt: "Creamy white burrata cheese with red cherry tomatoes and green basil leaves on rustic wooden board",
    dietary: ["vegetarian"],
    ingredients: ["Burrata artigianale", "Pomodorini", "Basilico", "Olio extravergine", "Sale marino"],
    chefNote: "La nostra burrata viene prodotta quotidianamente da un caseificio locale",
    chefNoteEn: "Our burrata is produced daily by a local dairy",
    wineParings: ["Negroamaro Rosato", "Fiano di Avellino"],
    seasonal: false,
    origin: "Andria, Puglia"
  },
  {
    id: 3,
    name: "Polpo alla Griglia",
    nameEn: "Grilled Octopus",
    description: "Polpo grigliato con patate, olive taggiasche e prezzemolo",
    descriptionEn: "Grilled octopus with potatoes, Taggiasca olives and parsley",
    price: 18.00,
    category: "secondi",
    image: "https://images.unsplash.com/photo-1727198826208-5a01e77f8ca3",
    alt: "Grilled octopus tentacles with golden potatoes, black olives and fresh parsley on white plate",
    dietary: ["gluten-free"],
    ingredients: ["Polpo fresco", "Patate", "Olive taggiasche", "Prezzemolo", "Limone", "Olio extravergine"],
    chefNote: "Il polpo viene cotto lentamente per garantire la massima tenerezza",
    chefNoteEn: "The octopus is slow-cooked to ensure maximum tenderness",
    wineParings: ["Greco di Tufo", "Fiano di Avellino"],
    seasonal: false,
    origin: "Costa Adriatica"
  },
  {
    id: 4,
    name: "Focaccia Barese",
    nameEn: "Bari-Style Focaccia",
    description: "Focaccia tradizionale con pomodorini, olive e origano",
    descriptionEn: "Traditional focaccia with cherry tomatoes, olives and oregano",
    price: 6.50,
    category: "antipasti",
    image: "https://images.unsplash.com/photo-1636367989765-db1ebdae1408",
    alt: "Golden brown focaccia bread topped with red cherry tomatoes, black olives and green oregano on wooden cutting board",
    dietary: ["vegan"],
    ingredients: ["Farina tipo 0", "Pomodorini", "Olive", "Origano", "Olio extravergine", "Sale"],
    chefNote: "Impastata e lievitata secondo la tradizione barese",
    chefNoteEn: "Kneaded and leavened according to Bari tradition",
    wineParings: ["Negroamaro Rosato"],
    seasonal: false,
    origin: "Bari, Puglia"
  },
  {
    id: 5,
    name: "Cavatelli al Ragù",
    nameEn: "Cavatelli with Meat Sauce",
    description: "Pasta fresca con ragù di carne mista cotto lentamente",
    descriptionEn: "Fresh pasta with slow-cooked mixed meat sauce",
    price: 15.50,
    category: "primi",
    image: "https://images.unsplash.com/photo-1665118439337-0564904e671a",
    alt: "Bowl of cavatelli pasta with rich brown meat sauce and grated cheese on ceramic plate",
    dietary: [],
    ingredients: ["Cavatelli freschi", "Carne mista", "Pomodoro", "Vino rosso", "Cipolla", "Carota", "Sedano"],
    chefNote: "Il ragù cuoce per 4 ore per sviluppare tutti i sapori",
    chefNoteEn: "The ragù cooks for 4 hours to develop all flavors",
    wineParings: ["Primitivo di Manduria", "Aglianico del Vulture"],
    seasonal: false,
    origin: "Puglia"
  },
  {
    id: 6,
    name: "Melanzane alla Parmigiana",
    nameEn: "Eggplant Parmigiana",
    description: "Melanzane fritte a strati con pomodoro, mozzarella e parmigiano",
    descriptionEn: "Layered fried eggplant with tomato, mozzarella and parmesan",
    price: 13.00,
    category: "secondi",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_149f54e86-1765630896712.png",
    alt: "Layered eggplant parmigiana with melted cheese, red tomato sauce and fresh basil in baking dish",
    dietary: ["vegetarian"],
    ingredients: ["Melanzane", "Pomodoro", "Mozzarella", "Parmigiano", "Basilico", "Olio"],
    chefNote: "Ricetta della nonna, preparata con amore e pazienza",
    chefNoteEn: "Grandmother's recipe, prepared with love and patience",
    wineParings: ["Primitivo di Manduria", "Negroamaro"],
    seasonal: true,
    origin: "Sud Italia"
  },
  {
    id: 7,
    name: "Insalata di Mare",
    nameEn: "Seafood Salad",
    description: "Selezione di frutti di mare freschi con limone e prezzemolo",
    descriptionEn: "Selection of fresh seafood with lemon and parsley",
    price: 16.00,
    category: "antipasti",
    image: "https://images.unsplash.com/photo-1732565600318-b95129833f0a",
    alt: "Fresh seafood salad with shrimp, octopus, mussels and squid dressed with lemon and parsley on white plate",
    dietary: ["gluten-free"],
    ingredients: ["Polpo", "Calamari", "Gamberi", "Cozze", "Limone", "Prezzemolo", "Olio extravergine"],
    chefNote: "Tutto il pesce viene selezionato fresco ogni mattina al mercato",
    chefNoteEn: "All seafood is selected fresh every morning at the market",
    wineParings: ["Greco di Tufo", "Fiano di Avellino"],
    seasonal: false,
    origin: "Costa Adriatica"
  },
  {
    id: 8,
    name: "Tiramisu della Casa",
    nameEn: "House Tiramisu",
    description: "Classico tiramisù con savoiardi, mascarpone e caffè espresso",
    descriptionEn: "Classic tiramisu with ladyfingers, mascarpone and espresso coffee",
    price: 7.50,
    category: "dolci",
    image: "https://images.unsplash.com/photo-1723597784457-4c4b304e6830",
    alt: "Layered tiramisu dessert with cocoa powder dusting, coffee-soaked ladyfingers and mascarpone cream in glass dish",
    dietary: ["vegetarian"],
    ingredients: ["Savoiardi", "Mascarpone", "Uova", "Caffè espresso", "Cacao", "Zucchero"],
    chefNote: "Preparato al momento con mascarpone artigianale",
    chefNoteEn: "Freshly prepared with artisanal mascarpone",
    wineParings: ["Moscato di Trani"],
    seasonal: false,
    origin: "Italia"
  },
  {
    id: 9,
    name: "Verdure Grigliate",
    nameEn: "Grilled Vegetables",
    description: "Selezione di verdure di stagione grigliate con olio e erbe aromatiche",
    descriptionEn: "Selection of seasonal grilled vegetables with oil and aromatic herbs",
    price: 8.50,
    category: "contorni",
    image: "https://images.unsplash.com/photo-1662966725829-47cbefd3a0dd",
    alt: "Colorful grilled vegetables including zucchini, eggplant, bell peppers and tomatoes on white serving platter",
    dietary: ["vegan", "gluten-free"],
    ingredients: ["Zucchine", "Melanzane", "Peperoni", "Pomodori", "Erbe aromatiche", "Olio extravergine"],
    seasonal: true,
    origin: "Puglia"
  },
  {
    id: 10,
    name: "Panna Cotta ai Frutti di Bosco",
    nameEn: "Panna Cotta with Berries",
    description: "Panna cotta cremosa con coulis di frutti di bosco freschi",
    descriptionEn: "Creamy panna cotta with fresh berry coulis",
    price: 7.00,
    category: "dolci",
    image: "https://images.unsplash.com/photo-1723485160042-452e7dce4eba",
    alt: "White panna cotta dessert topped with red berry sauce and fresh berries in elegant glass",
    dietary: ["vegetarian", "gluten-free"],
    ingredients: ["Panna", "Zucchero", "Vaniglia", "Gelatina", "Frutti di bosco"],
    chefNote: "Dolce leggero e delicato, perfetto per concludere il pasto",
    chefNoteEn: "Light and delicate dessert, perfect to end the meal",
    wineParings: ["Moscato di Trani"],
    seasonal: true,
    origin: "Italia"
  },
  {
    id: 11,
    name: "Brasato al Primitivo",
    nameEn: "Beef Braised in Primitivo Wine",
    description: "Brasato di manzo cotto lentamente nel vino Primitivo con verdure",
    descriptionEn: "Beef braised slowly in Primitivo wine with vegetables",
    price: 22.00,
    category: "secondi",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14dfb28c4-1764835135955.png",
    alt: "Tender braised beef in rich red wine sauce with roasted vegetables on white plate",
    dietary: ["gluten-free"],
    ingredients: ["Manzo", "Primitivo", "Carote", "Cipolla", "Sedano", "Rosmarino", "Alloro"],
    chefNote: "Cottura lenta di 6 ore per una carne che si scioglie in bocca",
    chefNoteEn: "6-hour slow cooking for melt-in-your-mouth meat",
    wineParings: ["Primitivo di Manduria", "Aglianico del Vulture"],
    seasonal: false,
    origin: "Puglia"
  },
  {
    id: 12,
    name: "Cannoli Siciliani",
    nameEn: "Sicilian Cannoli",
    description: "Cannoli croccanti ripieni di ricotta dolce con gocce di cioccolato",
    descriptionEn: "Crispy cannoli filled with sweet ricotta and chocolate chips",
    price: 6.50,
    category: "dolci",
    image: "https://images.unsplash.com/photo-1730433879554-bdd269e757a7",
    alt: "Golden crispy cannoli shells filled with white ricotta cream and chocolate chips on decorative plate",
    dietary: ["vegetarian"],
    ingredients: ["Ricotta", "Zucchero", "Cioccolato", "Pasta per cannoli", "Pistacchi"],
    chefNote: "Riempiti al momento per mantenere la croccantezza",
    chefNoteEn: "Filled to order to maintain crispiness",
    wineParings: ["Moscato di Trani"],
    seasonal: false,
    origin: "Sicilia"
  }];


  const handleFilterChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
  }, []);

  const filteredDishes = dishes.filter((dish) => {
    // Category filter
    if (filters.category !== 'all' && dish.category !== filters.category) {
      return false;
    }

    // Dietary filter
    if (filters.dietary.length > 0) {
      const hasAllDietary = filters.dietary.every((diet) =>
      dish.dietary.includes(diet)
      );
      if (!hasAllDietary) return false;
    }

    // Search filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const searchableText = `${dish.name} ${dish.nameEn} ${dish.description} ${dish.descriptionEn} ${dish.ingredients.join(' ')}`.toLowerCase();
      if (!searchableText.includes(query)) {
        return false;
      }
    }

    return true;
  });

  return (
    <div>
      <MenuFilters onFilterChange={handleFilterChange} />
      
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          {filteredDishes.length === 0 ?
          <div className="text-center py-16">
              <p className="font-headline text-2xl text-muted-foreground mb-2">
                Nessun piatto trovato
              </p>
              <p className="font-body text-sm text-muted-foreground">
                Prova a modificare i filtri di ricerca
              </p>
            </div> :

          <>
              <div className="text-center mb-8">
                <p className="font-body text-muted-foreground">
                  {filteredDishes.length} {filteredDishes.length === 1 ? 'piatto trovato' : 'piatti trovati'}
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredDishes.map((dish) =>
              <DishCard key={dish.id} dish={dish} />
              )}
              </div>
            </>
          }
        </div>
      </section>
    </div>);

};

export default MenuInteractive;