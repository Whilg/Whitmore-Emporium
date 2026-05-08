import { Injectable, signal, effect, inject } from '@angular/core';
import { Game } from '../models/game.model';
import { AuthService } from './auth.service';
import { Firestore, doc, onSnapshot, setDoc, updateDoc } from '@angular/fire/firestore';

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private firestore = inject(Firestore)
    private authService = inject(AuthService);

    // Signals para os dados do usuário
    purchasedGames = signal<Game[]>([]);
    wishlist = signal<Game[]>([]);
    isAdmin = signal<boolean>(false);

    constructor() {
        // Toda vez que o authService.currentUser() mudar (login ou logout), ele roda de novo
        effect(() => {
            const user = this.authService.currentUser();
            if (user) {
                // Se logou, busca a pasta dele no banco
                this.loadUserData(user.id);
            }   else {
                // Se deslogou, esvazia as listas na tela por segurança
                this.wishlist.set([]);
                this.purchasedGames.set([]);
            }
        });
    }
    
    // Função para carregar os dados do usuário específico na nuvem
    private loadUserData(userId: string) {
        // Aponta para a pasta 'users' e para o arquivo com o ID exato do usuário
        const userDocRef = doc(this.firestore, `users/${userId}`);

        onSnapshot(userDocRef, (docSnap) => {
            if (docSnap.exists()) {
                const data = docSnap.data();
                this.wishlist.set(data['wishlist'] || []);
                this.purchasedGames.set(data['purchasedGames'] || []);
                this.isAdmin.set(data['isAdmin'] || false);
            }   else {
                // Se a pessoa acabou de criar a conta, o arquivo dela não existe. O setDoc cria o arquivo zerado no firebase.
                setDoc(userDocRef, { wishlist: [], purchasedGames: [], isAdmin: false });
                this.isAdmin.set(false);
            }
        });
    }

    // Função que atualiza a Lista de Desejos
    async toggleWishlist(game: Game) {
        const user = this.authService.currentUser();
        if (!user) return; // Só quem estiver logado pode ver a lista

        const currentList = this.wishlist();
        const exists = currentList.find(g => g.id === game.id);

        let newList;
        if (exists) {
            newList = currentList.filter(g => g.id !== game.id); // Remove
        }   else {
            newList = [...currentList, game]; // Adiciona
        }

        // Atualiza a tela instantaneamente
        this.wishlist.set(newList);

        // Salva a nova lista no cofre da nuvem
        const userDocRef = doc(this.firestore, `users/${user.id}`);
        await updateDoc(userDocRef, { wishlist: newList });
    }

    // Função para salvar a compra após o Checkout
    async addPurchasedGames(games: Game[]) {
        const user =this.authService.currentUser();
        if (!user) return; // Não tá logado, não vê

        const currentGames = this.purchasedGames();

        // Junta os jogos que a pessoa já tinha com os que acabou de comprar
        const updatedLibrary = [...currentGames, ...games];

        // Atualiza a tela
        this.purchasedGames.set(updatedLibrary);

        // Salva na nuvem
        const userDocRef = doc(this.firestore, `users/${user.id}`);
        await updateDoc(userDocRef, { purchasedGames: updatedLibrary });
    }
}