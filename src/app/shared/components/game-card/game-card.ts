import { Component, input, inject } from '@angular/core';
import { Game } from '../../../models/game.model';
import { RouterLink } from '@angular/router';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-game-card',
  imports: [RouterLink],
  templateUrl: './game-card.html',
  styleUrl: './game-card.css',
})
export class GameCard {
  // O 'input' (com i minúsculo) é a versão moderda dos Signals para receber os dados
  // Aqui, recebe o objeto chamado 'game' que segue o molde Game
  game = input.required<Game>();

  userService = inject(UserService);
}
