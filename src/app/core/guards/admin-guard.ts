import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService);
  const authService = inject(AuthService);
  const router = inject(Router);

  // Primeira verificação: Está logado?
  if (!authService.currentUser()) {
    // Se não tiver, manda direto para o login
    router.navigate(['/login']);
    return false;
  }

  // Segunda verificação: É Admin?
  if (userService.isAdmin()) {
    return true;
  } else {
    alert('Aviso da Administração:\n\nLamento, senhor(a). O acesso aos aposentos gerenciais e de curadoria é estritamente reservado aos administradores autorizados do Whitmore Emporium.');
    router.navigate(['/']) // Manda de volta para a Home
    return false;
  }
};
