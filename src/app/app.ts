import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UserService } from './services/user-service';
import { TokenService } from './services/token-service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('AngularOnlineRestaurant');

  private userService = inject(UserService);
  private tokenService = inject(TokenService);

  ngOnInit(): void {

    const token = this.tokenService.getAccessToken();

    if(!token) return;

    this.userService.isProfileLoading.set(true)

    this.userService.getUserProfile()
    .pipe(finalize(() => this.userService.isProfileLoading.set(false)))
    .subscribe({
      next: (res) => {
        this.userService.profile.set(res.data)
      },
      error: (err) => {
        console.log(err);
      
        if (err.status === 401) {
          this.tokenService.removeTokens();
          this.userService.profile.set(null);
        }
      }
    })

  }
  
}
