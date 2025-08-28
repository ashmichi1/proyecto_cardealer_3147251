import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { InvertorsService } from './invertors.service';
import { CreateInvertorDto } from './dto/create-invertor.dto';
import { UpdateInvertorDto } from './dto/update-invertor.dto';

@Controller('invertors')
export class InvertorsController {
  constructor(private readonly invertorsService: InvertorsService) {}

  @Post()
  create(@Body() createInvertorDto: CreateInvertorDto) {
    return this.invertorsService.create(createInvertorDto);
  }

  @Get()
  findAll() {
    return this.invertorsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.invertorsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateInvertorDto: UpdateInvertorDto) {
    return this.invertorsService.update(+id, updateInvertorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.invertorsService.remove(+id);
  }
}
