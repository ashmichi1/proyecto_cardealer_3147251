import { Module } from '@nestjs/common';
import { InvertorsService } from './invertors.service';
import { InvertorsController } from './invertors.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [InvertorsController],
  providers: [InvertorsService],
})
export class InvertorsModule {}
