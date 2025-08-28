import { Module } from '@nestjs/common';
import { UsuarioController } from './usuarios.controller';
import { UsuariosService } from './usuarios.service';
import { PrismaModule } from 'src/prisma/prisma.module';



@Module({
  
  imports: [PrismaModule],
  controllers: [UsuarioController],
  providers: [ UsuariosService],
})
export class UsuariosModule {}



