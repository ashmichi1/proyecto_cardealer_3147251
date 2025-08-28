import { Controller,
   Get,
   Patch,
   Post,
   Delete,
   Param,
   Body} from '@nestjs/common';
import path from 'path';

import { UsuariosService } from './usuarios.service';


@Controller("usuarios")
export class UsuarioController {
  usuariosService: any;
  prisma: any;

  constructor(private service:UsuariosService ){}
 
//endpint:
//destino de la request
//se escribe como una función 
//en una clase controlador

  @Get()
  consultarUsuario() {
    return this.service.findAll();
  }


  @Get(":id")
  consultarUsuarioporId(@Param("id") id: string){
    return this.service.findOne(+id);
  }

  @Post()
  crearUsuario(@Body()Body:any){
    return this.
    service.
    create (Body);
  }

  @Patch(':id')
  update(@Param('id') id: string,
        @Body() body: any) {
    return {
      "exito": true,
      "message": "se actualizo correctamente el registro",
      "id_travelers": id,
      "data": this.service.update(+id, body)
    }
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}