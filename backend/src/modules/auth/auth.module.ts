import { FirebaseModule } from "@config/auth/firebase.module";
import { Module } from "@nestjs/common";
import { AUTH_PROVIDER } from "@shared/interfaces";
import { AuthService } from "./auth.service";
import { FirebaseAuthProvider } from "./providers/firebase.provider";

@Module({
	imports: [FirebaseModule],
	providers: [
		AuthService,
		{
			provide: AUTH_PROVIDER,
			useClass: FirebaseAuthProvider,
		},
	],

	controllers: [],
	exports: [AuthService],
})
export class AuthModule {}
