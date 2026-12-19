export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string | null;
  picture: string | null;
  address: string | null;
  age: number | null;
  id: number;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfileResponse {
  data: UserProfile;
}

export interface ForgotPasswordResponse {
    data: string
}

export interface ChangePasswordResponse {
    isSuccess: boolean;
    error: string | null
}

export interface ChangePasswordRequest {
  oldPassword: string
  newPassword: string
  confirmPassword: string
}

export interface ResendEmailResponse {
  isSuccess: boolean;
  error: string | null
}