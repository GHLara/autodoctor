import { Inject, Injectable } from "@nestjs/common";
import { AUTH_PROVIDER } from "@shared/interfaces";
import { type IAuthProvider } from "./interfaces/auth-provider.interface";

@Injectable()
export class AuthService {
	constructor(
		@Inject(AUTH_PROVIDER)
		private readonly authProvider: IAuthProvider,
	) {}

	async validateToken(token: string) {
		return this.authProvider.validateToken(token)
	}
}
