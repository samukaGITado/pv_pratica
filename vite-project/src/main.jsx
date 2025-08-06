import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PokemonForm from "./PokemonForm.jsx"
import PokemonVotos from "./PokemonVotos.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PokemonVotos />
  </StrictMode>,
)
