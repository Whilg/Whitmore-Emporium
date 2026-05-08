import { Injectable, inject, signal } from '@angular/core';
import { Game } from '../models/game.model';
import { Firestore, collection, onSnapshot, addDoc, doc, updateDoc } from '@angular/fire/firestore';

@Injectable({
    providedIn: 'root' // Isso diz ao Angular que o serviço está disponível no app todo
})

export class GameService {
    private firestore = inject(Firestore); // Banco de Dados do Firebase
    
    gamesList = signal<Game[]>([]);

    constructor() {
        this.loadGames();
    }

    loadGames() {
        const gamesRef = collection(this.firestore, 'games');
        
        // 2. Usamos o onSnapshot (forma raiz e indestrutível do Firebase)
        onSnapshot(gamesRef, (snapshot) => {
            // Ele pega os documentos crus do Firebase e nós mesmos montamos a lista
            const gamesFromDB = snapshot.docs.map(doc => ({
                id: doc.id, // Pega o ID gerado pelo Firebase
                ...doc.data() // Despeja o resto dos dados (title, price, imageUrl, etc)
            })) as unknown as Game[];
    
            // Atualiza o Signal. A mágica acontece aqui!
            this.gamesList.set(gamesFromDB);
          
        }, (error) => {
            console.error("Erro na leitura do banco:", error);
        });
    }

    async addGame(newGame: any) {
        try {
            const gamesRef = collection(this.firestore, 'games');
            await addDoc(gamesRef, newGame);
        }   catch (error) {
            console.error("Erro ao adicionar jogo: ", error);
            alert("Houve um erro ao tentar salvar o jogo no banco");
        }
    }

    async updateGame(gameId: string, updatedData: any) {
        const gameRef = doc(this.firestore, `games/${gameId}`);
        return updateDoc(gameRef, updatedData);
    }
    
}