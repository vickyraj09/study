import React, { useState, useEffect } from 'react'
import axios from 'axios';
import './App.css'

function App() {
  const [jokes, setJokes] = useState([]);

  useEffect(() => {
    axios.get('/api/jokes')
      .then(response => setJokes(response.data))
      .catch(error => console.error('Error fetching jokes:', error));
  }, []);

  return (
    <div className="app">
      <h1>Welcome to the Joke App!</h1>

      <div className="jokes-container">
        {
          jokes.map((joke) => (
            <div className="joke-card" key={joke.idx}>
              <h6>{joke.idx}</h6>
              <h2>{joke.title}</h2>
              <p>{joke.joke}</p>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default App