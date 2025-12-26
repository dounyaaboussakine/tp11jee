import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, tap } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private api = 'http://localhost:8080/api/products';

  constructor(private http: HttpClient) {}

  list(): Observable<Product[]> {
    return this.http.get<Product[]>(this.api);
  }

  get(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.api}/${id}`);
  }

  create(p: Product): Observable<any> {
    const productToSend = {
      name: p.name,
      price: p.price,
      stock: p.stock,
      categoryId: p.categoryId
    };
    
    console.log('🟡 Service: Envoi du produit:', productToSend);
    
    return this.http.post<any>(this.api, productToSend).pipe(
      tap(response => console.log('✅ Service: Réponse reçue:', response)),
      catchError(error => {
        console.error('❌ Service: Erreur:', error);
        throw error;
      })
    );
  }

  update(id: number, p: Product): Observable<any> {
    const productToSend = {
      name: p.name,
      price: p.price,
      stock: p.stock,
      categoryId: p.categoryId
    };
    
    return this.http.put<any>(`${this.api}/${id}`, productToSend);
  }

  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.api}/${id}`);
  }

  listByCategory(categoryId: number): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.api}/category/${categoryId}`);
  }
}