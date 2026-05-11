import { DecodedIdToken } from "firebase-admin/auth";

export interface IAuthProvider {
    validateToken(token: string): Promise<DecodedIdToken>
}