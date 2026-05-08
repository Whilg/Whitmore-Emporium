import { Component, inject, signal, computed } from '@angular/core';
import { GameService } from '../../services/game.service';
import { GameCard } from '../../shared/components/game-card/game-card';

@Component({
  selector: 'app-home',
  imports: [GameCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // Injeta o serviço usando a função inject()
  gameService = inject(GameService);

  // Pega todos os jogos
  allGames = computed(() => this.gameService.gamesList());

  // Signal para controlar quantos jogos aparecem na grade de baixo
  limit = signal(4);

  // Jogos em Destaque (os 4 primeiros para o Carrossel)
  featuredGames = computed(() => this.gameService.gamesList().slice(0, 4));

  // Jogos para a Grade (mostra apenas até o limite atual)
  visibleGames = computed(() => this.allGames().slice(0, this.limit()));

  currentIndex = signal(0);

  next() {
    this.currentIndex.update(i => (i + 1) % this.featuredGames().length);
  }

  prev() {
    this.currentIndex.update(i => (i - 1 + this.featuredGames().length) % this.featuredGames().length);
  }

  // Função para o botão "Ver Mais"
  showMore() {
    this.limit.set(11);
  }
}
