// infra/firebase/firebase.module.ts

import { Module } from "@nestjs/common";
import { firebaseConfig } from "./firebase";

@Module({
  providers: [...firebaseConfig],
  exports: [...firebaseConfig],
})
export class FirebaseModule {}