import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsuariosService {

  constructor(
    private prisma: PrismaService
  ) {}

  create(body: any) {
    return this.prisma.usuarios.create({
      data: body
  })
}

  findAll() {
    return this.prisma.usuarios.findMany({
      orderBy: { name: 'desc'},
    })
  }

  findOne(id: number) {
    return this.prisma.usuarios.findFirst({
      where:{ id: id}
    })
  }

  async update(id: number,
    body: any) {
      return await this.prisma.usuarios.update({
        where: { id: id },
        data: body
      })
  }

  async remove(id: number) {
    await this.prisma.usuarios.delete({
      where: { id: id }
    })
    return {
      "exito": true,
      "message": "se elimino correctamente el registro",
      "id": id
    }
  }    
}