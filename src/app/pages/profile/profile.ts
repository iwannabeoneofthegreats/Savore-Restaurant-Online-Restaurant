import { Component, inject, signal } from '@angular/core';
import { UserService } from '../../services/user-service';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { Router, RouterLink } from '@angular/router';
import { ChangePasswordRequest } from '../../models/user-models';
import { AuthService } from '../../services/auth-service';
import { TokenService } from '../../services/token-service';
import { EditProfileDetailsRequest } from '../../models/auth-models';
import { EditProductQuantityRequest } from '../../models/main-models';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-profile',
  imports: [Navbar, Footer, RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {

  private readonly userService = inject(UserService)
  private readonly authService = inject(AuthService)
  private readonly TokenService = inject(TokenService)
  private router = inject(Router)

  profile = this.userService.profile
  activeSection = signal<'personal' | 'password' | 'settings'>('personal');

  firstName = signal('');
  lastName = signal('');
  phoneNumber = signal('');
  picture = signal('');
  address = signal('');
  age = signal<number>(0);
  isEditing = signal(false);
  oldPassword = signal('')
  newPassword = signal('')
  confirmPassword = signal('')
  successMessage = signal(false)
  isEditingPassword = signal(false)
  errorMessage = signal('')
  deleteSuccessMessage = signal(false)
  private deleteSuccessTimeout?: ReturnType<typeof setTimeout>;

  toNumber(value: string): number {
    return Number(value);
  }

  changePassword(): void {

    this.isEditingPassword.set(true)
    this.successMessage.set(false)
    this.errorMessage.set('')

    if (!this.oldPassword() || !this.newPassword() || !this.confirmPassword()) {
      this.errorMessage.set('Please complete all password fields.');
      return;
    }

    if(this.newPassword() !== this.confirmPassword()) {
      this.errorMessage.set('Your new passwords do not match.');
      return;
    }

    const body: ChangePasswordRequest = {
      oldPassword: this.oldPassword(),
      newPassword: this.newPassword(),
      confirmPassword: this.confirmPassword()
  }

    this.userService.changePassword(body).pipe(finalize(() => this.isEditingPassword.set(false))).subscribe({
      next: (res) => {
        if(res.isSuccess) {
          this.successMessage.set(true)

          this.oldPassword.set('');
          this.newPassword.set('');
          this.confirmPassword.set('');
        } else{
          this.errorMessage.set(res.error || 'Unable to change your password.');
        }
      },
      error: (err) => {
        console.error(err);
        this.errorMessage.set('Something went wrong. Please try again.');
      }
    })  

  }

  logout(): void {
    this.TokenService.removeTokens();
    this.userService.profile.set(null);
    this.router.navigate(['/']);
  }

  editProfileDetails(): void {

  const body: EditProfileDetailsRequest = {
    firstName: this.firstName(),
    lastName: this.lastName(),
    phoneNumber: this.phoneNumber(),
    picture: this.picture(),
    address: this.address(),
    age: this.age()
  };

  this.authService.editProfileDetails(body).subscribe({
    next: (res) => {
      if(res.isSuccess) {
        this.userService.profile.update(profile => profile ? {
          ...profile,
          firstName: this.firstName(),
          lastName: this.lastName(),
          phoneNumber: this.phoneNumber(),
          picture: this.picture(),
          address: this.address(),
          age: this.age()
          
        }: null)

        this.successMessage.set(true)
      } else {
        this.errorMessage.set(res.error?.message ?? 'Unable to load your profile')
      }
    },
    error: (err) => {
      this.errorMessage.set('Something went wrong. Please try again.');
    }
  })

  }

  startEditing(): void {
    const user = this.profile();

    if (!user) return;

    this.firstName.set(user.firstName);
    this.lastName.set(user.lastName);
    this.phoneNumber.set(user.phoneNumber ?? '');
    this.address.set(user.address ?? '');
    this.age.set(user.age ?? 0);
    this.picture.set(user.picture ?? '');

    this.isEditing.set(true);
  }

  cancelEditing(): void {
    this.isEditing.set(false);
    this.errorMessage.set('');
  }

  deleteProfile(): void {
    this.deleteSuccessMessage.set(false)
    clearTimeout(this.deleteSuccessTimeout)

    this.authService.deleteProfile().subscribe({
      next: (res) => {
        if(res.isSuccess) {
          this.deleteSuccessMessage.set(true)
          this.deleteSuccessTimeout = setTimeout(() => {
            this.TokenService.removeTokens()
            this.router.navigate(['/'])
          }, 2500)
        } else {
          console.error(res.error?.message)
        }
      },
      error: (err) => {
        console.error(err)
      }
    })

  }

}