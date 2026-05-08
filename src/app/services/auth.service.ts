import { Injectable, inject, signal } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, authState } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { User } from '../models/user.model';

@Injectable({
    providedIn: 'root'
})

export class AuthService{
    private auth = inject(Auth);
    private router = inject(Router);

    // A "Pulseira VIP". Se for null, não tem ninguém logado
    currentUser = signal<User | null>(null)

    constructor() {
        // O "olheiro". Ele roda sozinho sempre que o usuário abre o site, loga ou desloga
       authState(this.auth).subscribe(firebaseUser => {
        if (firebaseUser) {
            this.currentUser.set({
                id: firebaseUser.uid,
                email: firebaseUser.email!,
                displayName: firebaseUser.displayName || firebaseUser.email!.split('@')[0],
                avatarUrl: firebaseUser.photoURL || '../../../public/assets/default-avatar.png'
            });
        }   else {
            this.currentUser.set(null); // Limpa o signal se não tiver ninguém
        }
       });
    }

    async login(email: string, pass: string) {
        try {
            await signInWithEmailAndPassword(this.auth, email, pass);
            this.router.navigate(['/']);
        } catch (error) {
            alert('Erro ao fazer login. Verifique seu e-mail e senha');
        }
    }

    async register(email: string, pass: string, displayName: string) {
        try {
          // 1. Cria a conta na nuvem
          const credentials = await createUserWithEmailAndPassword(this.auth, email, pass);
          // 2. Atualiza o perfil lá na nuvem para gravar o nome que a pessoa escolheu
          await updateProfile(credentials.user, { displayName: displayName });
          this.router.navigate(['/']);
        } catch (error) {
          alert('Erro ao registrar. A senha precisa ter no mínimo 6 caracteres.');
        }
    }

    async logout() {
        await signOut(this.auth);
        this.router.navigate(['/login']);
    }

    async updateProfile(newName: string, newPhoto: string) {
        const user = this.auth.currentUser;
        if (user) {
            await updateProfile(user, {
                displayName: newName,
                photoURL: newPhoto
            });
            this.currentUser.update(curr => curr ? { ...curr, displayName: newName, avatarUrl: newPhoto } : null);
        }
    }

}