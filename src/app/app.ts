import { Component, signal } from '@angular/core';
import {CreateProductComponent} from './products/create-product/create-product';

@Component({
  selector: 'app-root',
  imports: [CreateProductComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('product-manager-client');
}
