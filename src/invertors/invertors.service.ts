import { Injectable } from '@nestjs/common';
import { CreateInvertorDto } from './dto/create-invertor.dto';
import { UpdateInvertorDto } from './dto/update-invertor.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class InvertorsService {
  create(createInvertorDto: CreateInvertorDto) {
    throw new Error('Method not implemented.');
  }
  constructor(
    private prisma: PrismaService
    ) {}
   
  findAll() {
   return this.prisma.inventors.findMany()
   orderBy: [{id: 'asc'}]
    
  }

  findOne(id: number) {
    return `This action returns a #${id} invertor`;
  }

  update(id: number, updateInvertorDto: UpdateInvertorDto) {
    return `This action updates a #${id} invertor`;
  }

  remove(id: number) {
    return `This action removes a #${id} invertor`;
  }
}
