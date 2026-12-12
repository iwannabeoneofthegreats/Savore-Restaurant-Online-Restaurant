import { Component, inject } from '@angular/core';
import { UserService } from '../../services/user-service';
import { Navbar } from '../../components/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [Navbar, Footer, RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {

  private readonly userService = inject(UserService)
  
  profile = this.userService.profile


}
