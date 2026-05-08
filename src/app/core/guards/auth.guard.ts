import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router' ;
import { AuthService } from '../../services/auth.service';

// Isso é uma função que o Angular roda ANTES de abrir uma página
export const authGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    // Se o usuário estiver logado, deixa passar
    if (authService.currentUser()) {
        return true;
    }

    // Se não está logado, barra e manda para a página de login
    router.navigate(['/login']);
    return false;
}