import { AuthPayload } from '../types/index';
export declare function generateToken(payload: AuthPayload): string;
export declare function generateRefreshToken(payload: AuthPayload): string;
export declare function verifyToken(token: string): AuthPayload | null;
export declare function decodeToken(token: string): AuthPayload | null;
//# sourceMappingURL=jwt.d.ts.map