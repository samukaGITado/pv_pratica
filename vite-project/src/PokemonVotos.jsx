import React, { useState } from "react";

const pokemonsIniciais = [
  { nome: "Pikachu", votos: 0, cor: "#FFD54F", imagem: "https://img.icons8.com/color/452/pikachu-pokemon.png" },
  { nome: "Bulbasaur", votos: 0, cor: "#AED581", imagem: "https://img.icons8.com/color/96/000000/bulbasaur.png" },
  { nome: "Squirtle", votos: 0, cor: "#B3E5FC", imagem: "https://img.icons8.com/color/96/000000/squirtle.png" },
  { nome: "Charmander", votos: 0, cor: "#EF5350", imagem: "https://img.icons8.com/color/96/000000/charmander.png" },
];

const Paa = () => {
  const [pokemons, setPokemons] = useState(pokemonsIniciais);

  const votar = (index) => {
    const novosPokemons = [...pokemons];
    novosPokemons[index].votos += 1;
    setPokemons(novosPokemons);
  };

  const resetar = () => {
    setPokemons(pokemonsIniciais.map(p => ({ ...p, votos: 0 })));
  };

  const vencedor = pokemons.reduce((max, p) => p.votos > max.votos ? p : max, pokemons[0]);

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <div style={styles.section}>
          <h2 style={styles.header}>Título da Votação</h2>
          {pokemons.map((pokemon, index) => (
            <div key={pokemon.nome} style={{ ...styles.barra(pokemon.cor) }}>
              {pokemon.votos} votos - {pokemon.nome}
              <button style={styles.botaoVotar} onClick={() => votar(index)}>Votar</button>
            </div>
          ))}
          <button style={styles.botaoResetar} onClick={resetar}>Resetar Votação</button>
        </div>

        <div style={styles.section}>
          <h2 style={styles.header}>Pokémon vencedor</h2>
          <img
            src={vencedor.imagem}
            alt={vencedor.nome}
            style={styles.img}
          />
          <p style={styles.nomeVencedor}>{vencedor.nome}</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  body: {
    margin: 0,
    fontFamily: "Arial, sans-serif",
    backgroundImage: "url('https://i.imgur.com/ZrN7EQN.png')",
    backgroundSize: "40px",
    minHeight: "100vh",
    padding: "40px",
  },
  container: {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "flex-start",
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "8px",
  },
  section: {
    width: "40%",
  },
  header: {
    backgroundColor: "#8B2C2C",
    color: "white",
    padding: "10px",
    textAlign: "center",
    borderRadius: "4px",
  },
  barra: (cor) => ({
    backgroundColor: cor,
    margin: "10px 0",
    padding: "10px",
    borderRadius: "4px",
    fontWeight: "bold",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  }),
  botaoVotar: {
    marginLeft: "10px",
    padding: "4px 10px",
    border: "none",
    borderRadius: "4px",
    backgroundColor: "#5D4037",
    color: "white",
    cursor: "pointer",
  },
  botaoResetar: {
    marginTop: "20px",
    padding: "6px 12px",
    backgroundColor: "#8B2C2C",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  img: {
    display: "block",
    margin: "20px auto",
    maxWidth: "100%",
    backgroundColor: "#FFD54F",
    padding: "10px",
    borderRadius: "8px",
  },
  nomeVencedor: {
    textAlign: "center",
    fontSize: "18px",
    fontWeight: "bold",
    marginTop: "10px",
  },
};

export default Paa;
