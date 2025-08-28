import { PartialType } from '@nestjs/mapped-types';
import { CreateInvertorDto } from './create-invertor.dto';

export class UpdateInvertorDto extends PartialType(CreateInvertorDto) {}
