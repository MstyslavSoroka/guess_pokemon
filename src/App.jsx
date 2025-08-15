import './App.css';
import { useState, useEffect, useRef } from 'react';

function App() {
  const [pokemon, setPokemon] = useState(null);
  const [diff, setDiff] = useState(5);
  const [points, setPoints] = useState(
    parseInt(localStorage.getItem('points')) || 0,
  );
  const [msg, setMsg] = useState('');
  const pokemonRef = useRef();

  const fetchPokemon = async () => {
    try {
      const id = Math.floor(Math.random() * 898) + 1;
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await response.json();
      setPokemon(data);
      setDiff(5);
      pokemonRef.current.value = '';
      console.log(`Answer: ${data.species.name}`);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!pokemon) return;

    const usrGuess = pokemonRef.current.value.trim().toLowerCase();

    if (usrGuess !== pokemon.species?.name && diff > 0) {
      setDiff(diff - 1);
      setMsg('Try again');
    } else if (diff === 0) {
      setMsg('You lost, click next to try again');
    } else {
      fetchPokemon();
      const newPoints = points + diff;
      setPoints(newPoints);
      localStorage.setItem('points', newPoints);
      setMsg(`You won scoring ${diff} points`);
    }
  };

  return (
    <>
      <p className="absolute right-10 top-10">Points: {points}</p>
      {pokemon && (
        <img
          style={{ filter: `blur(${diff * 2}px)` }}
          className="w-50 m-auto ease-in-out duration-500"
          alt="pokemon"
          src={pokemon.sprites.front_default}
        />
      )}
      <p className="text-center text-lg md:text-2xl">{msg}</p>
      <form className="flex flex-col items-center pt-5" onSubmit={handleSubmit}>
        <input
          type="text"
          className="text-center border-1 rounded-2xl p-5 md:pr-10 md:pl-10 pt-2 pb-2"
          placeholder="type your guess here"
          ref={pokemonRef}
        />
        <div className="pt-5 flex gap-5">
          <button type="submit">Guess</button>
          <button type="button" onClick={fetchPokemon}>
            Next
          </button>
        </div>
      </form>
    </>
  );
}

export default App;
