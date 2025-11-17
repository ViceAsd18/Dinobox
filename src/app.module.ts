import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { EncomiendasModule } from './encomiendas/encomiendas.module';

@Module({
  imports: [AuthModule, UsersModule, RolesModule, UsuariosModule, EncomiendasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
