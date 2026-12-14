export interface RegisterRequest {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}

export interface Register {
    token: string;
}

export interface RegisterResponse {
    data: Register
}

export interface VerifyRequest {
    email: string;
    code: string;
}

export interface Verify {
    accessToken: string;
    refreshToken: string;
    isVerified: boolean;
}

export interface VerifyResponse {
    data: Verify
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface Login {
    accessToken: string;
    refreshToken: string;
    isVerified: boolean;
}

export interface LoginResponse {
    data: Login
}

export interface DeleteProfileResponse {
  isSuccess: boolean;
  error: {
    message: string;
    statusCode: number;
  } | null;
}

export interface EditProfileDetailsRequest {
  firstName: string,
  lastName: string,
  phoneNumber: string,
  picture: string,
  address: string,
  age: number
}

export interface EditProfileDetailsResponse {
  isSuccess: boolean;
  error: {
    message: string;
    statusCode: number;
  } | null;   
}