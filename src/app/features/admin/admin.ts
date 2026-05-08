import { Component, inject, OnInit, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms'
import { GameService } from '../../services/game.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [ReactiveFormsModule], // Essencial para formulários
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {
  private fb = inject(FormBuilder);
  private gameService = inject(GameService);
  private router = inject(Router);
  route = inject(ActivatedRoute);

  isEditing = signal(false);
  gameIdToEdit = signal<string | null>(null);

  // Os campos que o administrador precisa preencher
  gameForm = this.fb.group({
    title: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    description: ['', Validators.required],
    category: ['', Validators.required],
    developer: ['', Validators.required],
    publisher: ['', Validators.required],
    imageUrl: [''],
    minRequirements: ['', Validators.required],
    recRequirements: ['', Validators.required]
  });

  ngOnInit() {
    // Olha pra URL pra ver se tem um "?edit=ID_DO_JOGO"
    const id = this.route.snapshot.queryParamMap.get('edit');

    if (id) {
      this.isEditing.set(true);
      this.gameIdToEdit.set(id);

      const game = this.gameService.gamesList().find(g => String(g.id) === id);

      if (game) {
        this.gameForm.patchValue({
          title: game.title,
          price: game.price,
          description: game.description,
          category: game.category,
          developer: game.developer,
          publisher: game.publisher,
          imageUrl: game.imageUrl,
          minRequirements: game.requirements?.minimum || '',
          recRequirements: game.requirements?.recommended || ''
        });
      }
    }
  }

  onSubmit() {
    if (this.gameForm.valid) {
      const rawValue = this.gameForm.getRawValue();

      const gameData = {
        title: rawValue.title!,
        price: rawValue.price!,
        description: rawValue.description!,
        category: rawValue.category!,
        developer: rawValue.developer!,
        publisher: rawValue.publisher!,
        imageUrl: rawValue.imageUrl || 'assets/placeholder.jpg',
        requirements: {
          minimum: rawValue.minRequirements!,
          recommended: rawValue.recRequirements!
        }
      };

      if (this.isEditing()) {
        this.gameService.updateGame(this.gameIdToEdit()!, gameData);
        alert('Registro do título atualizado com sucesso.');
      } else {
        this.gameService.addGame(gameData);
        alert ('Novo título adicionado ao catálogo com sucesso!');
      }

      this.router.navigate(['/']);
    }
  }
}
