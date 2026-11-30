import { Test, TestingModule } from '@nestjs/testing';
import { ConfigTotalService } from './config-total.service';

describe('ConfigTotalService', () => {
  let service: ConfigTotalService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ConfigTotalService],
    }).compile();

    service = module.get<ConfigTotalService>(ConfigTotalService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
