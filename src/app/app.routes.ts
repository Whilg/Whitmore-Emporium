import { Routes, CanActivateFn } from '@angular/router';
import { Home } from './features/home/home';
import { Auth } from './features/auth/auth';
import { Profile } from './features/profile/profile';
import { GameDetails } from './features/game-details/game-details';
import { Admin } from './features/admin/admin';
import { Cart } from './features/cart/cart';
import { Checkout } from './features/checkout/checkout';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin-guard';


export const routes: Routes = [
    // Quando a URL for vazia (tela inicial), abre a Home
    { path: '', component: Home },

    // Quando a URL for /login, abre o Auth
    { path: 'login', component: Auth },

    // Quando a URL for /perfil, abre o Profile
    { path: 'perfil', component: Profile, canActivate: [authGuard] },

    // O ":" indica que o 'id' é um parâmetro que vai mudar
    { path: 'jogo/:id', component: GameDetails },

    // Quando a URL for /admin, abre o painel de admin
    { path: 'admin', component: Admin, canActivate: [adminGuard] },

    // Quando a URL for /carrinho, abre o carrinho de compras
    { path: 'carrinho', component: Cart },

    // Quando a URL for /checkout, abre a tela de pagamento
    { path: 'checkout', component: Checkout, canActivate: [authGuard] },
    
    // Se o usuário digitar uma URL que não existe, manda de volta para a Home
    { path: '**', redirectTo: '' },

    
];