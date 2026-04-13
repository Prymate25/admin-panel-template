import { AuthResponse, LoginRequest, RegisterRequest } from '../types/index';
export declare class AuthService {
    login(request: LoginRequest): Promise<AuthResponse>;
    register(request: RegisterRequest): Promise<AuthResponse>;
    refreshToken(token: string): Promise<{
        token: string;
        refreshToken: string;
    }>;
    logout(token: string): void;
}
export declare const authService: AuthService;
//# sourceMappingURL=auth.service.d.ts.map