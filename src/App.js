import React from 'react';
import JumpGameVI from './JumpGameVI.js';
import './JumpGameVI.css';

function App() {
  return (
    <div className="app">
            <header className="app-header">
                <h1>Jump Game VI Solver</h1>
                <p>Find the maximum score by jumping through the array</p>
            </header>
            <main className="app-main">
                <JumpGameVI />
            </main>
        </div>
  );
}

export default App;