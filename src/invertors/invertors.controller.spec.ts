import { Test, TestingModule } from '@nestjs/testing';
import { InvertorsController } from './invertors.controller';
import { InvertorsService } from './invertors.service';

describe('InvertorsController', () => {
  let controller: InvertorsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InvertorsController],
      providers: [InvertorsService],
    }).compile();

    controller = module.get<InvertorsController>(InvertorsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
