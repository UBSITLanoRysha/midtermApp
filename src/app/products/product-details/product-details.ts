import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Product, PRODUCTS } from '../products';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetailsComponent implements OnInit {
  product: Product | undefined;

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      const found = PRODUCTS.find(p => p.id === id);
      if (found) {
        this.product = { ...found };
      }
    });
  }

  saveChanges(): void {
    if (this.product) {
      const index = PRODUCTS.findIndex(p => p.id === this.product!.id);
      if (index !== -1) {
        PRODUCTS[index] = { ...this.product };
      }
      alert('Changes saved!');
    }
  }

  goBack(): void {
    this.router.navigate(['/plist']);
  }
}