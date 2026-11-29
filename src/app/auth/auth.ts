export interface AuthResponse {
    token: string;
    type: string;
    expiresAt: number;
    userName: string;
}

export class RegisterRequest {
    name!: string;
    email!: string;
    password!: string;
}

export class LoginRequest {
    email!: string;
    password!: string;
}