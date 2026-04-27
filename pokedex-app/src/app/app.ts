import { Component } from '@angular/core';
import { PokemonListComponent } from './pokemon-list/pokemon-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PokemonListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'pokedex-app';
}