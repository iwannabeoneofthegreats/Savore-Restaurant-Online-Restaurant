import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { DeleteProfileResponse, EditProfileDetailsRequest, EditProfileDetailsResponse, LoginRequest, LoginResponse, RegisterRequest, RegisterResponse, VerifyRequest, VerifyResponse } from '../models/auth-models';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly http = inject(HttpClient)
  private readonly base_url = environment.ApiUrl

  register(body: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(`${this.base_url}/auth/register`,
      body
    )
  }

  verify(body: VerifyRequest): Observable<VerifyResponse> {
    return this.http.put<VerifyResponse>(`${this.base_url}/auth/verify-email`,
      body
    )
  }

  login(body: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.base_url}/auth/login`,
      body
    )
  }

  editProfileDetails(body: EditProfileDetailsRequest): Observable<EditProfileDetailsResponse> {
    return this.http.put<EditProfileDetailsResponse>(`${this.base_url}/users/edit`,
      body
    )
  }

  deleteProfile(): Observable<DeleteProfileResponse> {
    return this.http.delete<DeleteProfileResponse>(`${this.base_url}/users/delete`)
  }



}
