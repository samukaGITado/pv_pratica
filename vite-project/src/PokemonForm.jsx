import React from "react";
import "./index.css";
import pokemon_img from "/download.png"

export default function App() {
  return (
    <div className="container">
      <div className="left">
        <img
          src={pokemon_img}
          alt="Pokémon"
          className="pokemon-img"
        />
      </div>
      <div className="right">
        <h1 className="title">Pokémon</h1>
        <form className="form">
          <input type="text" placeholder="Nome" required />
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Senha" required />
          <button type="submit">Cadastrar</button>
        </form>
      </div>
    </div>
  );
} 
