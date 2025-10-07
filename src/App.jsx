import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [deck, setDeck] = useState(null);
  const [card, setCard] = useState(null); 
  const [error, setError] = useState(""); 

  useEffect(() => {
    async function fetchDeck(){
      const res = await fetch("https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1");
      const data = await res.json();
      setDeck(data.deck_id);
    }
    fetchDeck();
  }, []);

  async function drawCard() {
    if (!deck) return;

    const res = await fetch(`https://deckofcardsapi.com/api/deck/${deck}/draw/?count=1`);
    const data = await res.json();

    if (data.remaining === 0) {
        setError("No cards remaining!");
    } else { 
        setCard(data.cards[0]);
        setError("");
        console.log(data.cards[0]);
    }
    
} 

async function shuffleDeck() {
  if (!deck) return;
  const res = await fetch(`https://deckofcardsapi.com/api/deck/${deck}/shuffle/`);
  const data = await res.json();
  setCard(null);
  setError("");
  console.log("Deck shuffled");
}


  return (
    <>
      <h1> Deck of Cards...  </h1>
      <button onClick={drawCard}> DRAW </button>
      {error && <p style={{color: "red"}}>{error}</p>}

        {card && (
          <div>
            <p>{card.value} of {card.suit}</p>
            <img src={card.image} alt={`${card.value} of ${card.suit}`} />
          </div>
       )}

      <button onClick={shuffleDeck} > SHUFFLE </button>
    </>
  ); 
}


export default App
