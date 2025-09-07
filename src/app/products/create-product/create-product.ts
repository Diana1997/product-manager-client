import { Component } from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {Product} from '../product';
import {CommonModule} from '@angular/common';
import {Router} from '@angular/router';
import {ProductService} from '../provider.service';


@Component({
  selector: 'app-create-product',
  templateUrl: './create-product.html',
  styleUrls: ['./create-product.css'],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [ProductService],
})
export class CreateProductComponent {
  productForm: FormGroup;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService) {
    console.log("CreateProductComponent");
    this.productForm = this.fb.group({
      name: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    const payload: Product = { name: this.productForm.value.name };

    this.productService.createProduct(payload).subscribe({
      next: () => {
        this.submitting = false;
        alert('Product created');
        this.productForm.reset();
      },
      error: (err: any) => {
        console.error(err);
        this.submitting = false;
      }
    });
  }

  onCancel(): void {
    this.productForm.reset();
  }
}
