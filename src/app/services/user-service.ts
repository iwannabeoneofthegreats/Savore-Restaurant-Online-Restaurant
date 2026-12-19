import { inject, Injectable, signal } from '@angular/core';
import { ChangePasswordRequest, ChangePasswordResponse, ForgotPasswordResponse, ResendEmailResponse, UserProfile, UserProfileResponse } from '../models/user-models';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private readonly http = inject(HttpClient)
  private readonly base_url = environment.ApiUrl
  
  profile = signal<UserProfile | null>(null)
  isProfileLoading = signal(false)

  getUserProfile(): Observable<UserProfileResponse> {
    return this.http.get<UserProfileResponse>(`${this.base_url}/users/profile`)
  }

  forgotPassword(email: string): Observable<ForgotPasswordResponse> {
    return this.http.post<ForgotPasswordResponse>(`${this.base_url}/auth/forgot-password/${encodeURIComponent(email)}`,
      {}
    )
  }

  changePassword(body: ChangePasswordRequest): Observable<ChangePasswordResponse> {
    return this.http.put<ChangePasswordResponse>(`${this.base_url}/users/change-password`,
      body
    )
  }
  
  resendEmailVerification(email: string): Observable<ResendEmailResponse> {
    return this.http.post<ResendEmailResponse>(`${this.base_url}/auth/resend-email-verification/${encodeURIComponent(email)}`,
  {}
    )
  }

}
