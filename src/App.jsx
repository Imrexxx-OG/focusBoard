import React from 'react';
import Board from './components/Board.jsx';
import ThemeSwitcher from './components/ThemeSwitcher.jsx';
import './App.css'; // You can add more styles here if needed

function App() {
  return (
    <div>
      <ThemeSwitcher />
      <Board />
    </div>
  );
}

export default App;