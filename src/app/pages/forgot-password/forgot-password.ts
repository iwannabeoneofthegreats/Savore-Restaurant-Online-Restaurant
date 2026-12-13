import { Component, inject, signal } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user-service';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-forgot-password',
  imports: [Navbar, Footer, RouterLink, ReactiveFormsModule, FormsModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss',
})
export class ForgotPassword {

  private userService = inject(UserService);

  isLoading = signal(false);
  successMessage = signal('');
  errorMessage = signal('');

  forgotPasswordForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    })
  });

  email = this.forgotPasswordForm.controls.email

  forgotPassword(): void {

    if (this.email.invalid || this.isLoading()) {
      this.forgotPasswordForm.controls.email.markAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.successMessage.set('');
    this.errorMessage.set('');

    this.userService.forgotPassword(this.email.value.trim()).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.successMessage.set(
          'If an account exists with this email, you will receive a password reset link shortly.'
        );
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMessage.set(
          'Something went wrong. Please try again later.'
        );
      }
    });
  }
}