import { Injectable, signal, computed } from '@angular/core';
import { Game } from '../models/game.model';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    // O carrinho começa de padrão vaizo
    items = signal<Game[]>([]);

    // O 'computed' calcula o total automaticamente toda vez que 'items' mudar
    totalPrice = computed(() => {
        // O método 'reduce' soma os preços de todos os jogos da lista
        return this.items().reduce((acc, game) => acc + game.price, 0)
    });

    addToCart(game: Game) {
        // Verifica se o jogo já está no carrinho
        const alredyInCart = this.items().find(item => item.id === game.id);

        if (!alredyInCart) {
            this.items.update(currentItems => [...currentItems, game]);
            alert('${game.title} foi adicionado ao seu carrinho!');
        } else {
            alert('O jogo ${game.title} já se encontra no seu carrinho.');
        }
    }

    removeFromCart(gameId: number) {
        this.items.update(currentItems => currentItems.filter(item => item.id !== gameId))
    }

    clearCart() {
        this.items.set([]); // Esvazia o carrinho
    }
}