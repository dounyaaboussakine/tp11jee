import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="card">
      <div class="card-header">
        <h2>{{ isEditMode ? 'Modifier le Produit' : 'Nouveau Produit' }}</h2>
      </div>
      <div class="card-body">
        <form (ngSubmit)="onSubmit()" #productForm="ngForm">
          <div class="form-group mb-3">
            <label for="name">Nom *</label>
            <input
              type="text"
              id="name"
              name="name"
              [(ngModel)]="product.name"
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
            <label for="price">Prix (MAD) *</label>
            <input
              type="number"
              id="price"
              name="price"
              [(ngModel)]="product.price"
              #price="ngModel"
              required
              min="0"
              step="0.01"
              class="form-control"
              [class.is-invalid]="price.invalid && price.touched"
            />
            <div *ngIf="price.invalid && price.touched" class="invalid-feedback">
              Le prix est obligatoire et doit être positif.
            </div>
          </div>
          
          <div class="form-group mb-3">
            <label for="stock">Stock *</label>
            <input
              type="number"
              id="stock"
              name="stock"
              [(ngModel)]="product.stock"
              #stock="ngModel"
              required
              min="0"
              class="form-control"
              [class.is-invalid]="stock.invalid && stock.touched"
            />
            <div *ngIf="stock.invalid && stock.touched" class="invalid-feedback">
              Le stock est obligatoire et doit être positif.
            </div>
          </div>
          
          <div class="form-group mb-3">
            <label for="category">Catégorie *</label>
            <select
              id="category"
              name="categoryId"
              [(ngModel)]="product.categoryId"
              #category="ngModel"
              required
              class="form-control"
              [class.is-invalid]="category.invalid && category.touched"
            >
              <option value="">Sélectionnez une catégorie</option>
              <option *ngFor="let category of categories" [value]="category.id">
                {{ category.name }}
              </option>
            </select>
            <div *ngIf="category.invalid && category.touched" class="invalid-feedback">
              La catégorie est obligatoire.
            </div>
          </div>
          
          <div class="d-flex gap-2">
            <button type="submit" class="btn btn-primary" [disabled]="productForm.invalid">
              {{ isEditMode ? 'Mettre à jour' : 'Créer' }}
            </button>
            <a routerLink="/products" class="btn btn-secondary">Annuler</a>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: []
})
export class ProductFormComponent implements OnInit {
  product: Product = { name: '', price: 0, stock: 0, categoryId: 0 };
  categories: Category[] = [];
  isEditMode = false;
  productId?: number;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.isEditMode = true;
        this.productId = +id;
        this.loadProduct(this.productId);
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
        alert('Erreur lors du chargement des catégories');
      }
    });
  }

  loadProduct(id: number): void {
    this.productService.get(id).subscribe({
      next: (data) => {
        this.product = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement du produit:', error);
        alert('Erreur lors du chargement du produit');
      }
    });
  }

  onSubmit(): void {
    if (this.isEditMode && this.productId) {
      this.productService.update(this.productId, this.product).subscribe({
        next: () => {
          alert('Produit mis à jour avec succès');
          this.router.navigate(['/products']);
        },
        error: (error) => {
          console.error('Erreur lors de la mise à jour:', error);
          alert('Erreur lors de la mise à jour du produit');
        }
      });
    } else {
      this.productService.create(this.product).subscribe({
        next: () => {
          alert('Produit créé avec succès');
          this.router.navigate(['/products']);
        },
        error: (error) => {
          console.error('Erreur lors de la création:', error);
          alert('Erreur lors de la création du produit');
        }
      });
    }
  }
}