import { Inject, Injectable } from "@nestjs/common";
import { FIREBASE_AUTH } from "@shared/interfaces";
import { Auth, DecodedIdToken } from "firebase-admin/auth";
import { IAuthProvider } from "../interfaces/auth-provider.interface";

@Injectable()
export class FirebaseAuthProvider implements IAuthProvider {
	constructor(
		@Inject(FIREBASE_AUTH)
		private readonly auth: Auth,
	) {}

	async validateToken(token: string): Promise<DecodedIdToken> {
		return await this.auth.verifyIdToken(token);
	}
}
