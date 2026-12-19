import { Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegisterRequest, VerifyRequest } from '../../models/auth-models';
import { AuthService } from '../../services/auth-service';
import { finalize, timer } from 'rxjs';
import { TokenService } from '../../services/token-service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-register',
  imports: [RouterLink, Navbar, Footer, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {

  private authService = inject(AuthService)
  private tokenService = inject(TokenService)
  private destroyRef = inject(DestroyRef)
  private router = inject(Router)
  private userService = inject(UserService)

  showPassword = signal(false);
  showVerification = signal(false);
  showVerificationSuccess = signal(false);
  isResendingCode = signal(false);

  errorMessage = signal('');
  successMessage = signal('');
  isLoading = signal(false);
  isVerificationLoading = signal(false)

  registerForm = new FormGroup({
    firstName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    lastName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(8)],
    }),
  });

  verificationForm = new FormGroup({
    verificationCode: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  register(): void {

    if(this.isLoading()) return;

    if(this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const { firstName, lastName, email, password } = this.registerForm.getRawValue();
    const body: RegisterRequest = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      password,
    };

    this.authService.register(body)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (res) => {
          this.successMessage.set(
            'A verification code has been sent to your email.'
          );

          this.showVerification.set(true);
        },

        error: (err) => {
          this.errorMessage.set(
            err.status === 0
              ? 'Unable to connect to the server.'
              : err.status === 409
                ? 'An account with this email already exists.'
                : `Registration failed. Error: ${err.status}`
          );
        }
      });
    
  }

  verification(): void {

    if (this.isVerificationLoading()) return;

    if (this.verificationForm.invalid) {
      this.verificationForm.markAllAsTouched();
      return;
    }

    const code = this.verificationForm.controls.verificationCode.value.trim()
    const body: VerifyRequest = {
      email: this.registerForm.controls.email.value.trim(),
      code: code.trim()
    }

    this.authService.verify(body).pipe(finalize(() => this.isVerificationLoading.set(false))).subscribe({
      next: (res) => {
        
        this.tokenService.setTokens(
          res.data.accessToken,
          res.data.refreshToken
        )

        this.successMessage.set('Email verified successfully!')
        this.showVerificationSuccess.set(true)
        
          timer(2200)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(() => {
              void this.router.navigate(['/']);
            });
      },
      error: (err) => {
          this.errorMessage.set(
            err.status === 400
              ? 'Invalid or expired verification code.'
              : err.status === 0
                ? 'Unable to connect to the server.'
                : 'Verification failed. Please try again.'
          );
      }
    })

  }

  resendEmailVerification(): void {

    if(this.isResendingCode()) return;

    const email = this.registerForm.controls.email.value.trim()
    
    this.successMessage.set('')
    this.errorMessage.set('')
    this.isResendingCode.set(true)

    this.userService.resendEmailVerification(email).pipe(finalize(() => this.isResendingCode.set(false))).subscribe({
      next: () => {
        this.successMessage.set('A new verification code has been sent to your email.')
      },
      error: (err) => {
        this.errorMessage.set(
          err.status === 0
            ? 'Unable to connect to the server.'
            : err.status === 400
              ? 'Unable to resend the verification code. Please try again.'
              : 'Something went wrong. Please try again.'
        );
      }
      
    })
  }


}
