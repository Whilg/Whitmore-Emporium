import { Component, inject, signal, OnInit, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { GameService } from '../../services/game.service';
import { Game } from '../../models/game.model';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-game-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './game-details.html',
  styleUrl: './game-details.css',
})
export class GameDetails implements OnInit {
  route = inject(ActivatedRoute);
  gameService = inject(GameService);
  cartService = inject(CartService);
  authService = inject(AuthService);
  userService = inject(UserService);

  gameId = this.route.snapshot.paramMap.get('id');

  game = computed(() => {
    const idDaUrl = this.gameId || '';
    // O .toString() garante que não haja problema entre números e strings (IDs do Firebase são letras)
    return this.gameService.gamesList().find(g => String(g.id) === idDaUrl);
  });

  // Verifica se o jogo atua JÁ ESTÁ na lista de desejos
  isInWishlist = computed(() => {
    const currentGame = this.game();
    if (!currentGame) return false;
    return this.userService.wishlist().some(item => item.id === currentGame.id);
  });

  toggleWishlist() {
    const currentGame = this.game();
    if (currentGame) {
      this.userService.toggleWishlist(currentGame);
    }
  }


  ngOnInit() {
    // Pega o ID da URL (ex: /jogo/3 -> pega o "3")
    const id = Number(this.route.snapshot.paramMap.get('id'));

  }

  buyGame() {
    const currentGame = this.game();
    if (currentGame) {
      this.cartService.addToCart(currentGame);
    }
  }
}
