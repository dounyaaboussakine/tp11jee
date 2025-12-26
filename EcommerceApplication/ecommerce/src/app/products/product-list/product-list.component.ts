import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="d-flex justify-content-between align-items-center mb-4">
      <h2>Liste des Produits</h2>
      <a routerLink="/products/add" class="btn btn-primary">Nouveau Produit</a>
    </div>
    
    <div *ngIf="products.length === 0" class="alert alert-info">
      Aucun produit trouvé.
    </div>
    
    <table *ngIf="products.length > 0" class="table table-striped">
      <thead>
        <tr>
          <th>Nom</th>
          <th>Prix</th>
          <th>Stock</th>
          <th>Catégorie</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let product of products">
          <td>{{ product.name }}</td>
          <td>{{ product.price | currency:'MAD ' }}</td>
          <td>{{ product.stock }}</td>
          <td>{{ getCategoryName(product.categoryId) }}</td>
          <td>
            <a [routerLink]="['/products/edit', product.id]" class="btn btn-sm btn-secondary me-2">
              Modifier
            </a>
            <button (click)="deleteProduct(product.id!)" class="btn btn-sm btn-danger">
              Supprimer
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  `,
  styles: []
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  categories: Category[] = [];

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts(): void {
    this.productService.list().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des produits:', error);
        alert('Erreur lors du chargement des produits');
      }
    });
  }

  loadCategories(): void {
    this.categoryService.list().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des catégories:', error);
      }
    });
  }

  getCategoryName(categoryId: number): string {
    const category = this.categories.find(c => c.id === categoryId);
    return category ? category.name : 'Non spécifié';
  }

  deleteProduct(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.productService.delete(id).subscribe({
        next: () => {
          this.products = this.products.filter(p => p.id !== id);
          alert('Produit supprimé avec succès');
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          alert('Erreur lors de la suppression du produit');
        }
      });
    }
  }
}