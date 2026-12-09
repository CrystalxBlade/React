
import { useState } from "react";

function StateArrays() {
  const [games, setGames] = useState([
    "Elden Ring",
    "Tekken 8",
    "Hollow Knight"
  ]);

  function addGame() {
    setGames(previousGames => [
      ...previousGames,
      "Silksong"
    ]);
  }

  function removeGame(gameToRemove) {
    setGames(previousGames =>
      previousGames.filter(game => game !== gameToRemove)
    );
  }

  return (
    <div>
      <h2>State with Arrays</h2>

      <ul>
        {games.map(game => (
          <li key={game}>
            {game}

            <button onClick={() => removeGame(game)}>
              Remove
            </button>
          </li>
        ))}
      </ul>

      <button onClick={addGame}>
        Add Silksong
      </button>
    </div>
  );
}

export default StateArrays;
