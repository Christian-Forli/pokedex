import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Pokemon } from '../models/pokemon.model';
import { PokemonDetailComponent } from '../pokemon-detail/pokemon-detail';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule, PokemonDetailComponent],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css'
})
export class PokemonListComponent {
  selectedPokemon: Pokemon | null = null;

  myPokemons: Pokemon[] = [
    {
      id: 1,
      name: 'Bulbasaur',
      type: 'Erba',
      hp: 45,
      imageUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',
      description: 'Un seme misterioso era piantato sulla sua schiena fin dalla nascita.'
    },
    {
      id: 4,
      name: 'Charmander',
      type: 'Fuoco',
      hp: 39,
      imageUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',
      description: 'La fiamma sulla punta della coda indica le sue emozioni.'
    },
    {
      id: 7,
      name: 'Squirtle',
      type: 'Acqua',
      hp: 44,
      imageUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png',
      description: 'Spruzza acqua con grande forza dal suo guscio arrotondato.'
    },
    {
      id: 25,
      name: 'Pikachu',
      type: 'Elettro',
      hp: 35,
      imageUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
      description: 'Le guance conservano piccole quantità di elettricità.'
    },
    {
      id: 39,
      name: 'Jigglypuff',
      type: 'Normale',
      hp: 115,
      imageUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png',
      description: 'Canta finché il nemico non si addormenta.'
    }
  ];

  select(pokemon: Pokemon): void {
    this.selectedPokemon = pokemon;
  }
}