import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http"
import { inject } from "@angular/core"
import { AuthService } from "./auth-service"
import { catchError, throwError } from "rxjs";

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
    const service = inject(AuthService);
    const token = service.getToken();

    // public routes
    const isPublic =
        req.url.includes('/auth/login') || req.url.includes('/auth/register');

    const authReq =
        token && !isPublic 
        ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` }})
        : req;

    return next(authReq)
        .pipe(
            catchError((err: HttpErrorResponse) => {
                if(err.status === 401 && !isPublic){ // 401 = Unauthorized
                    service.logout();
                }

                return throwError(() => err);
            }),
        )
}