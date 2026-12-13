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