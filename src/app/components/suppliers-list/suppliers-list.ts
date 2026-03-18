import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SupplierService } from '../../services/supplier';
import { Supplier } from '../../models/supplier.interface';

@Component({
  selector: 'app-suppliers-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './suppliers-list.html',
  styleUrl: './suppliers-list.css'
})
export class SuppliersListComponent implements OnInit {
  suppliers: Supplier[] = [];
  filteredSuppliers: Supplier[] = [];
  selectedSupplier: Supplier | null = null;
  searchQuery: string = '';

  constructor(private supplierService: SupplierService) {}

  ngOnInit(): void {
    this.suppliers = this.supplierService.getSuppliers();
    this.filteredSuppliers = this.suppliers;
  }

  onSearch(): void {
    if (this.searchQuery.trim() === '') {
      this.filteredSuppliers = this.suppliers;
    } else {
      this.filteredSuppliers = this.supplierService.search(this.searchQuery);
    }
  }

  viewSupplierDetails(id: number): void {
    const found = this.suppliers.find(s => s.id === id);
    if (found) {
      this.selectedSupplier = { ...found };
    }
  }

  saveChanges(): void {
    if (this.selectedSupplier) {
      this.supplierService.updateSupplier(this.selectedSupplier);
      this.suppliers = this.supplierService.getSuppliers();
      this.filteredSuppliers = this.suppliers;
      alert('Supplier updated successfully!');
      this.selectedSupplier = null;
    }
  }

  deleteSupplier(id: number): void {
    if (confirm('Are you sure you want to delete this supplier?')) {
      this.supplierService.delete(id);
      this.suppliers = this.supplierService.getSuppliers();
      this.filteredSuppliers = this.suppliers;
    }
  }

  goBack(): void {
    this.selectedSupplier = null;
  }
}