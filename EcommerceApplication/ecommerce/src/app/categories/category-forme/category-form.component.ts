import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="card">
      <div class="card-header">
        <h2>{{ isEditMode ? 'Modifier la Catégorie' : 'Nouvelle Catégorie' }}</h2>
      </div>
      <div class="card-body">
        <form (ngSubmit)="onSubmit()" #categoryForm="ngForm">
          <div class="form-group mb-3">
            <label for="name">Nom *</label>
            <input
              type="text"
              id="name"
              name="name"
              [(ngModel)]="category.name"
              #name="ngModel"
              required
              class="form-control"
              [class.is-invalid]="name.invalid && name.touched"
            />
            <div *ngIf="name.invalid && name.touched" class="invalid-feedback">
              Le nom est obligatoire.
            </div>
          </div>
          
          <div class="form-group mb-3">
            <label for="description">Description</label>
            <textarea
              id="description"
              name="description"
              [(ngModel)]="category.description"
              class="form-control"
              rows="3"
            ></textarea>
          </div>
          
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary" [disabled]="categoryForm.invalid">
              {{ isEditMode ? 'Mettre à jour' : 'Créer' }}
            </button>
            <a routerLink="/categories" class="btn btn-secondary">Annuler</a>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: []
})
export class CategoryFormComponent implements OnInit {
  category: Category = { name: '', description: '' };
  isEditMode = false;
  categoryId?: number;

  constructor(
    private categoryService: CategoryService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.isEditMode = true;
        this.categoryId = +id;
        this.loadCategory(this.categoryId);
      }
    });
  }

  loadCategory(id: number): void {
    this.categoryService.get(id).subscribe({
      next: (data) => {
        this.category = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement de la catégorie:', error);
        alert('Erreur lors du chargement de la catégorie');
      }
    });
  }

  onSubmit(): void {
    if (this.isEditMode && this.categoryId) {
      this.categoryService.update(this.categoryId, this.category).subscribe({
        next: () => {
          alert('Catégorie mise à jour avec succès');
          this.router.navigate(['/categories']);
        },
        error: (error) => {
          console.error('Erreur lors de la mise à jour:', error);
          alert('Erreur lors de la mise à jour de la catégorie');
        }
      });
    } else {
      this.categoryService.create(this.category).subscribe({
        next: () => {
          alert('Catégorie créée avec succès');
          this.router.navigate(['/categories']);
        },
        error: (error) => {
          console.error('Erreur lors de la création:', error);
          alert('Erreur lors de la création de la catégorie');
        }
      });
    }
  }
}