import { Test, TestingModule } from '@nestjs/testing';
import { InvertorsService } from './invertors.service';

describe('InvertorsService', () => {
  let service: InvertorsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [InvertorsService],
    }).compile();

    service = module.get<InvertorsService>(InvertorsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
