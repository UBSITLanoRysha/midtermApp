import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: string;
  description: string;
}

export let PRODUCTS: Product[] = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 45000, stock: 10, status: 'Available', description: 'High-performance laptop' },
  { id: 2, name: 'Mouse', category: 'Accessories', price: 500, stock: 50, status: 'Available', description: 'Wireless mouse' },
  { id: 3, name: 'Keyboard', category: 'Accessories', price: 800, stock: 30, status: 'Available', description: 'Mechanical keyboard' },
  { id: 4, name: 'Monitor', category: 'Electronics', price: 12000, stock: 15, status: 'Available', description: '24 inch LED monitor' },
  { id: 5, name: 'Headphones', category: 'Accessories', price: 2500, stock: 25, status: 'Available', description: 'Noise cancelling headphones' },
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
  filteredProducts: Product[] = [];
  selectedProduct: Product | null = null;
  searchQuery: string = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.products = PRODUCTS;
    this.filteredProducts = this.products;
  }

  onSearch(): void {
    if (this.searchQuery.trim() === '') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(p =>
        p.name.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    }
  }

  viewProductDetails(id: number): void {
    const found = this.products.find(p => p.id === id);
    if (found) {
      this.selectedProduct = { ...found };
    }
  }

  saveChanges(): void {
    if (this.selectedProduct) {
      const index = PRODUCTS.findIndex(p => p.id === this.selectedProduct!.id);
      if (index !== -1) {
        PRODUCTS[index] = { ...this.selectedProduct };
        this.products = PRODUCTS;
        this.filteredProducts = this.products;
      }
      alert('Product updated successfully!');
      this.selectedProduct = null;
    }
  }

  deleteProduct(id: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      PRODUCTS = PRODUCTS.filter(p => p.id !== id);
      this.products = PRODUCTS;
      this.filteredProducts = this.products;
    }
  }

  goBack(): void {
    this.selectedProduct = null;
  }
}