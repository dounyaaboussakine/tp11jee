import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Liste des Catégories</h2>
      <a routerLink="/categories/add" class="btn btn-primary">Nouvelle Catégorie</a>
    </div>
    
    <div *ngIf="categories.length === 0" class="alert alert-info">
      Aucune catégorie trouvée.
    </div>
    
    <table *ngIf="categories.length > 0" class="table table-striped">
      <thead>
        <tr>
          <th>Nom</th>
          <th>Description</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let category of categories">
          <td>{{ category.name }}</td>
          <td>{{ category.description || 'Non spécifié' }}</td>
          <td>
            <a [routerLink]="['/categories/edit', category.id]" class="btn btn-sm btn-secondary me-2">
              Modifier
            </a>
            <button (click)="deleteCategory(category.id!)" class="btn btn-sm btn-danger">
              Supprimer
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  `,
  styles: []
})
export class CategoryListComponent implements OnInit {
  categories: Category[] = [];

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.list().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des catégories:', error);
        alert('Erreur lors du chargement des catégories');
      }
    });
  }

  deleteCategory(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
      this.categoryService.delete(id).subscribe({
        next: () => {
          this.categories = this.categories.filter(c => c.id !== id);
          alert('Catégorie supprimée avec succès');
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          alert('Erreur lors de la suppression de la catégorie');
        }
      });
    }
  }
}