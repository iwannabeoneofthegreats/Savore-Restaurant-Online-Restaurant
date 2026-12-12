import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { LoginRequest } from '../../models/auth-models';
import { AuthService } from '../../services/auth-service';
import { TokenService } from '../../services/token-service';
import { finalize, timer } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, Navbar, Footer],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  private authService = inject(AuthService)
  private userService = inject(UserService)
  private tokenService = inject(TokenService)
  private destroyRef = inject(DestroyRef)
  private router = inject(Router)

  showPassword = signal(false);

  errorMessage = signal('');
  successMessage = signal('');
  isLoading = signal(false);

  loginForm = new FormGroup({

    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(8)],
    }),

    rememberMe: new FormControl(false)
  });

  login(): void {

    if (this.isLoading()) return;

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password } = this.loginForm.getRawValue();

    const body: LoginRequest = {
      email: email.trim(),
      password
    };

    this.errorMessage.set('');
    this.successMessage.set('');
    this.isLoading.set(true);
    this.loginForm.disable();


    this.authService.login(body).pipe(finalize(() => {
      this.isLoading.set(false);
      this.loginForm.enable()
    }),
    takeUntilDestroyed(this.destroyRef)
  )
  .subscribe({
      next: (res) => {
        this.tokenService.setTokens(
          res.data.accessToken,
          res.data.refreshToken
        )

        this.isLoading.set(false);
        this.successMessage.set('Successfully signed in')
        
        timer(2200)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe(() => {
            void this.router.navigate(['/']);
          });

        this.userService.getUserProfile().subscribe({
          next: (userRes) => {
            this.userService.profile.set(userRes.data)
            this.router.navigate(['/'])
          },
          error: (err) => {
            this.errorMessage.set(
              err.status === 0
              ? 'Unable to connect to the server. Please check your internet connection.'
              : err.status === 401
              ? 'Your session could not be verified. Please sign in again.'
              : 'Login succeeded, but we could not load your profile. Please try again.'
            )
            this.tokenService.removeTokens();
          }
        })
      },
      error: (err) => {
          this.errorMessage.set(
            err.status === 0
              ? 'Unable to connect to the server.'
              : err.status === 401
                ? 'Incorrect email or password.'
                : 'Sign in failed. Please try again.'
          );
          this.isLoading.set(false)
      }
    })

  }
}