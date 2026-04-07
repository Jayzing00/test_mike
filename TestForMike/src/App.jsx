import { useMemo, useState } from 'react';
import dishes from './data.js';

const totalSlides = dishes.length;

const shoppingLists = {
  'Mediterrane Bowl': ['Quinoa', 'Kichererbsen', 'Avocado', 'Feta', 'Tomaten', 'Olivenöl'],
  'Sushi-Platte': ['Sushi-Reis', 'Nori-Algen', 'Lachs', 'Avocado', 'Wasabi', 'Sojasauce'],
  'Pasta mit Pesto': ['Pasta', 'Basilikum', 'Pinienkerne', 'Parmesan', 'Olivenöl', 'Knoblauch'],
  'Veggie Burger': ['Burger-Brötchen', 'Bohnenpatty', 'Rucola', 'Tomate', 'Zwiebel', 'Avocado'],
  'Mexikanische Tacos': ['Tortillas', 'Mais', 'Bohnen', 'Guacamole', 'Koriander', 'Limetten'],
  'Thai Curry': ['Kokosmilch', 'Currypaste', 'Tofu', 'Paprika', 'Zucchini', 'Reis'],
  'Breakfast Bowl': ['Haferflocken', 'Beeren', 'Joghurt', 'Honig', 'Bananen', 'Nüsse'],
  'Pizza Margherita': ['Pizzateig', 'Tomatensauce', 'Mozzarella', 'Basilikum', 'Olivenöl'],
  'Falafel Wrap': ['Wraps', 'Falafel', 'Hummus', 'Gurke', 'Tomate', 'Minze'],
  'Griechischer Salat': ['Gurke', 'Tomaten', 'Feta', 'Oliven', 'Zwiebel', 'Paprika'],
  'Burger mit Pommes': ['Burger-Brötchen', 'Rindfleisch', 'Salat', 'Käse', 'Kartoffeln', 'Ketchup'],
  'Shakshuka': ['Tomaten', 'Paprika', 'Eier', 'Zwiebel', 'Kreuzkümmel', 'Petersilie'],
  'Ramen': ['Ramen-Nudeln', 'Brühe', 'Schweinefleisch', 'Ei', 'Frühlingszwiebeln', 'Sojasauce'],
  'Caesar Salad': ['Römersalat', 'Croutons', 'Parmesan', 'Caesar-Dressing', 'Hähnchenbrust'],
  'Dessert-Bowl': ['Joghurt', 'Beeren', 'Müsli', 'Honig', 'Chia-Samen']
};

function App() {
  const [index, setIndex] = useState(0);
  const [likes, setLikes] = useState([]);
  const [selected, setSelected] = useState(null);

  const currentDish = dishes[index];
  const phase = useMemo(() => {
    if (selected) return 'done';
    if (index >= totalSlides) return 'summary';
    return 'gallery';
  }, [index, selected]);

  const handleChoice = (choice) => {
    setSelected(choice);
  };

  const handleLike = () => {
    if (currentDish) {
      setLikes((prev) => [...prev, currentDish]);
      setIndex((prev) => prev + 1);
    }
  };

  const handleSkip = () => {
    setIndex((prev) => prev + 1);
  };

  return (
    <div className="page-shell">
      <header>
        <h1>Food Gallery</h1>
        <p>Entdecke Gerichte, like deine Favoriten und erhalte danach eine Einkaufsliste.</p>
      </header>

      {phase === 'gallery' && currentDish && (
        <main className="card-shell">
          <div className="card">
            <img src={currentDish.image} alt={currentDish.name} />
            <div className="card-content">
              <span className="tag">{currentDish.category}</span>
              <h2>{currentDish.name}</h2>
              <p>{currentDish.description}</p>
              <div className="controls">
                <button type="button" className="skip" onClick={handleSkip}>Nächste</button>
                <button type="button" className="like" onClick={handleLike}>Like</button>
              </div>
            </div>
          </div>
          <div className="status">
            <p>{index + 1} / {totalSlides} Gerichte</p>
            <p>Likes: {likes.length}</p>
          </div>
        </main>
      )}

      {phase === 'summary' && (
        <main className="summary-shell">
          <h2>Deine Favoriten</h2>
          {likes.length === 0 ? (
            <p>Du hast noch keine Gerichte geliked. Klick weiter, um die Auswahl aufzubauen.</p>
          ) : (
            <div className="grid">
              {likes.map((dish) => (
                <button
                  key={dish.name}
                  className={selected === dish.name ? 'selected card-button' : 'card-button'}
                  type="button"
                  onClick={() => handleChoice(dish.name)}
                >
                  <img src={dish.image} alt={dish.name} />
                  <div>
                    <strong>{dish.name}</strong>
                    <p>{dish.category}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
          <p>Wähle eines deiner Lieblingsgerichte, um deine Einkaufsliste zu sehen.</p>
        </main>
      )}

      {phase === 'done' && selected && (
        <main className="result-shell">
          <h2>Einkaufsliste für {selected}</h2>
          <ul>
            {shoppingLists[selected]?.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>Du kannst jetzt einkaufen oder zurück zur Galerie gehen, um erneut zu wählen.</p>
          <button type="button" onClick={() => { setIndex(0); setLikes([]); setSelected(null); }}>Neu starten</button>
        </main>
      )}

      <footer>
        <p>Swipe durch ~15 Gerichte. Like die, die dir gefallen. Dann wähle eins aus.</p>
      </footer>
    </div>
  );
}

export default App;
