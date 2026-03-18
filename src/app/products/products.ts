import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 45000, stock: 10, status: 'Available', description: 'High-performance laptop' },
  { id: 2, name: 'Mouse', category: 'Accessories', price: 500, stock: 50, status: 'Available', description: 'Wireless mouse' },
  { id: 3, name: 'Keyboard', category: 'Accessories', price: 800, stock: 30, status: 'Available', description: 'Mechanical keyboard' },
];

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  products: Product[] = [];
  selectedProduct: Product | null = null;

  ngOnInit(): void {
    this.products = PRODUCTS;
  }

  viewProductDetails(id: number): void {
    const found = this.products.find(p => p.id === id);
    if (found) {
      this.selectedProduct = { ...found };
    }
  }

  saveChanges(): void {
    if (this.selectedProduct) {
      const index = this.products.findIndex(p => p.id === this.selectedProduct!.id);
      if (index !== -1) {
        this.products[index] = { ...this.selectedProduct };
        PRODUCTS[index] = { ...this.selectedProduct };
      }
      alert('Changes saved!');
      this.selectedProduct = null;
    }
  }

  goBack(): void {
    this.selectedProduct = null;
  }
}