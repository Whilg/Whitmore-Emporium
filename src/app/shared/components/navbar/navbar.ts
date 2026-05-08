import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  // Torna o authService público para o HTML poder acessar o currentUser()
  authService = inject(AuthService);

  cartService = inject(CartService);

  isDropdownOpen = signal(false);

  toggleDropdown() {
    this.isDropdownOpen.update(valor => !valor);
  }

  doLogout() {
    this.isDropdownOpen.set(false);
    this.authService.logout();
  }
}
