import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { UsuariosModule } from './usuarios/usuario.module';
import { InvertorsModule } from './invertors/invertors.module';
import { AppService } from './app.service'


@Module({
  imports: [UsuariosModule, InvertorsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
