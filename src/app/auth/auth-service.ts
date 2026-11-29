import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { LoginRequest, RegisterRequest } from "./auth";
import { Observable, tap } from "rxjs";
import { AuthResponse } from "./auth";
import { Router } from "@angular/router";

const TOKEN_KEY = 'todolist_token'

@Injectable({providedIn: 'root'})
export class AuthService {
    private readonly router = inject(Router);
    private readonly http = inject(HttpClient);

    private readonly baseUrl = 'https://todolist-api-java-y415.onrender.com/auth'
    private readonly loginUrl = `${this.baseUrl}/login`;
    private readonly registerUrl = `${this.baseUrl}/register`;

    register(request: RegisterRequest): Observable<AuthResponse> {
        return this.http
            .post<AuthResponse>(this.registerUrl, request)
            .pipe(tap((res) => localStorage.setItem(TOKEN_KEY, res.token)));
    }

    login(request: LoginRequest): Observable<AuthResponse> {
        return this.http
            .post<AuthResponse>(this.loginUrl, request)
            .pipe(tap((res) => localStorage.setItem(TOKEN_KEY, res.token)));
    }

    getToken(): string | null{
        return localStorage.getItem(TOKEN_KEY);
    }

    logout(){
        localStorage.removeItem(TOKEN_KEY);
        this.router.navigate(['/login']);
    }

    isLoggedIn(): boolean {
        return !!this.getToken();
    }
}