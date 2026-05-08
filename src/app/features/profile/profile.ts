import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';
import { GameCard } from '../../shared/components/game-card/game-card';
import { updateProfile } from '@angular/fire/auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [GameCard, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  authService = inject(AuthService);
  userService = inject(UserService);

  // Signal para controlar qual aba estamos vendo
  currentTab = signal<'games' | 'wishlist'>('games')

  isEditingProfile = signal(false);
  editName = signal('');
  editAvatar = signal('');

  startEdit() {
    const user = this.authService.currentUser();
    if (user) {
      this.editName.set(user.displayName);
      this.editAvatar.set(user.avatarUrl);
      this.isEditingProfile.set(true);
    }
  }

  cancelEdit() {
    this.isEditingProfile.set(false);
  }

  async saveProfile() {
    await this.authService.updateProfile(this.editName(), this.editAvatar());
    this.isEditingProfile.set(false);
  }
}
