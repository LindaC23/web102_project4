import { useState } from "react";
import AttributeButton from "./components/AttributeButton";
import "./App.css";

const API_KEY = import.meta.env.VITE_APP_ACCESS_KEY;

export default function App() {
  const [cat, setCat] = useState(null);
  const [banList, setBanList] = useState([]);

  async function discoverCat() {
    let validCat = false;

    const maxRetries = 10;
    let attempts = 0;

    while (!validCat && attempts < maxRetries) {
      attempts++;

      const response = await fetch(
        "https://api.thecatapi.com/v1/images/search?has_breeds=1",
        {
          headers: {
            "x-api-key": API_KEY,
          },
        }
      );

      const data = await response.json();

      if (!data[0].breeds.length) continue;

      const breed = data[0].breeds[0];

      const attributes = [
        breed.name,
        breed.origin,
        breed.weight.imperial.toString(),
        breed.life_span
      ];

      const banned = attributes.some((attribute) =>
        banList.includes(attribute)
      );

      if (!banned) {
        setCat({
          image: data[0].url,
          breed: breed.name,
          origin: breed.origin,
          weight: breed.weight.imperial,
          life_span: breed.life_span
        });

        validCat = true;
      }
      if (!validCat) {
        alert("No results found. Try removing some banned cats and try again.");
      }
    }
  }


  function toggleBan(value) {
    if (banList.includes(value)) {
      setBanList(banList.filter((item) => item !== value));
    } else {
      setBanList([...banList, value]);
    }
  }

  return (
    <div className="App">
      <div className="main">
        <h1>Trippin' on Cats</h1>
        <h2>Discover cats from your wildest dreams!</h2>
      
        <button className="discover-button" onClick={discoverCat}>Discover!</button>

        {cat && (

          <div className="card">

            {[
              { value: cat.breed, label: cat.breed },
              { value: cat.weight, label: `${cat.weight} lbs` },
              { value: cat.origin, label: cat.origin },
              { value: cat.life_span, label: `${cat.life_span} years` }
            ].map((attr) => (
              <AttributeButton
                key={attr.value}
                value={attr.value}
                label={attr.label}
                onBan={toggleBan}
              />
            ))}
            
            <img src={cat.image} alt={cat.breed} />
          </div>
        )}
      </div>

      <div className="ban-list">
        <h2>Ban List</h2>
        <p>Select an attribute in your listing to ban it</p>
        {banList.map((item) => (
          <button key={item} onClick={() => toggleBan(item)}>
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}