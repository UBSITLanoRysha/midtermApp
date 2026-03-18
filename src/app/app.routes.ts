import { Routes } from '@angular/router';
import { Home } from './comps/home/home';
import { Interpolation } from './databinding/interpolation/interpolation';
import { PropertyBinding } from './databinding/property-binding/property-binding';
import { EventBinding } from './databinding/event-binding/event-binding';
import { TwoWayBinding } from './databinding/twoway-binding/twoway-binding';
import { AttributeBinding } from './databinding/attribute-binding/attribute-binding';
import { ClassBinding } from './databinding/class-binding/class-binding';
import { StyleBinding } from './databinding/style-binding/style-binding';
import { ProductsListComponent } from './productList/productList';
import { Products } from './products/products';
import { SuppliersListComponent } from './components/suppliers-list/suppliers-list';
import { SupplierDetailsComponent } from './components/supplier-details/supplier-details';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'interpolation', component: Interpolation },
  { path: 'property-binding', component: PropertyBinding },
  { path: 'event-binding', component: EventBinding },
  { path: 'two-way', component: TwoWayBinding },
  { path: 'attribute', component: AttributeBinding },
  { path: 'class', component: ClassBinding },
  { path: 'style', component: StyleBinding },
  { path: 'plist', component: ProductsListComponent },
  { path: 'products', component: Products },
  { path: 'suppliers', component: SuppliersListComponent },
  { path: 'suppliers/:id', component: SupplierDetailsComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' }
];