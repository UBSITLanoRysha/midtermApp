import { Injectable } from '@angular/core';
import { Supplier } from '../models/supplier.interface';

@Injectable({
  providedIn: 'root'
})
export class SupplierService {

  private suppliers: Supplier[] = [
    { id: 1, supplierName: 'TechParts Co.', location: 'Manila', email: 'tech@parts.com', contactPerson: 'Ana Reyes', phone: '09171234561', productsSupplied: ['Keyboards', 'Mice'], status: 'Active' },
    { id: 2, supplierName: 'OfficeWorld', location: 'Cebu', email: 'info@officeworld.ph', contactPerson: 'Ben Santos', phone: '09171234562', productsSupplied: ['Paper', 'Pens'], status: 'Active' },
    { id: 3, supplierName: 'GadgetHub', location: 'Davao', email: 'sales@gadgethub.com', contactPerson: 'Clara Tan', phone: '09171234563', productsSupplied: ['Monitors', 'Webcams'], status: 'Active' },
    { id: 4, supplierName: 'PrintMaster', location: 'Baguio', email: 'orders@printmaster.ph', contactPerson: 'Dan Cruz', phone: '09171234564', productsSupplied: ['Ink', 'Toners'], status: 'Inactive' },
    { id: 5, supplierName: 'NetworkPro', location: 'Quezon City', email: 'support@netpro.com', contactPerson: 'Eva Lim', phone: '09171234565', productsSupplied: ['Routers', 'Cables'], status: 'Active' },
    { id: 6, supplierName: 'FurniturePlus', location: 'Makati', email: 'hello@furnitureplus.ph', contactPerson: 'Frank Go', phone: '09171234566', productsSupplied: ['Chairs', 'Desks'], status: 'Active' },
    { id: 7, supplierName: 'CoolAir Inc.', location: 'Pasig', email: 'info@coolair.com', contactPerson: 'Grace Uy', phone: '09171234567', productsSupplied: ['Air Conditioners', 'Fans'], status: 'Active' },
    { id: 8, supplierName: 'SafeGuard', location: 'Taguig', email: 'sales@safeguard.ph', contactPerson: 'Henry Sy', phone: '09171234568', productsSupplied: ['CCTV', 'Locks'], status: 'Inactive' },
    { id: 9, supplierName: 'CleanTech', location: 'Paranaque', email: 'contact@cleantech.com', contactPerson: 'Iris Dee', phone: '09171234569', productsSupplied: ['Sanitizers', 'Cleaners'], status: 'Active' },
    { id: 10, supplierName: 'PowerCell', location: 'Mandaluyong', email: 'info@powercell.ph', contactPerson: 'Jake Ong', phone: '09171234570', productsSupplied: ['Batteries', 'UPS'], status: 'Active' },
  ];

  getSuppliers(): Supplier[] {
    return this.suppliers;
  }

  getSupplierById(id: number): Supplier | undefined {
    return this.suppliers.find(s => s.id === id);
  }

  search(query: string): Supplier[] {
    return this.suppliers.filter(s =>
      s.supplierName.toLowerCase().includes(query.toLowerCase())
    );
  }

  updateSupplier(updatedSupplier: Supplier): void {
    const index = this.suppliers.findIndex(s => s.id === updatedSupplier.id);
    if (index !== -1) {
      this.suppliers[index] = { ...updatedSupplier };
    }
  }

  delete(id: number): void {
    this.suppliers = this.suppliers.filter(s => s.id !== id);
  }
}