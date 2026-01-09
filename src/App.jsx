import React from 'react';
import './App.css';

import WeatherInfo from './components/WeatherInfo';
import Counter from './components/Counter';
import TempCheck from './components/TempCheck';
import AgeCheck from './components/AgeCheck';
import SpeedCheck from './components/SpeedCheck';

function App() {
  return (
    <div className="container">
      <header>
        <h1>Assignment 53 - React Basics</h1>
        <p>Student Name: [Naveen E ]</p>
        <h2 style={{ color: 'red', fontWeight: 'bold' }}>
  SOFT LOGISTICS SYSTEMS
</h2>
      </header>

      <hr className="divider" />

     
      <div className="assignment-list">
        
        <section className="item">
          <WeatherInfo />
        </section>

        <section className="item">
          <Counter />
        </section>

        <section className="item">
          <TempCheck />
        </section>

        <section className="item">
          <AgeCheck />
        </section>

        <section className="item">
          <SpeedCheck />
        </section>

      </div>
    </div>
  );
}

export default App;