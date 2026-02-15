import type { State } from "./state.js";

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  const name = args[0];

  if (!name) {
    console.log("Please provide a pokemon name.");
    return;
  }

  console.log(`Throwing a Pokeball at ${name}...`);

  try {
    const pokemon = await state.pokeAPI.fetchPokemon(name);

    const catchChance = 1 - pokemon.base_experience / 600;

    if (Math.random() < catchChance) {
      console.log(`${pokemon.name} was caught!`);
      console.log("You may now inspect it with the inspect command.");
      state.pokedex[pokemon.name] = pokemon;
    } else {
      console.log(`${pokemon.name} escaped!`);
    }
  } catch {
    console.log("Pokemon not found.");
  }
}

