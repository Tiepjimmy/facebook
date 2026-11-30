import { Test, TestingModule } from '@nestjs/testing';
import { ConfigTotalController } from './config-total.controller';

describe('ConfigTotalController', () => {
  let controller: ConfigTotalController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ConfigTotalController],
    }).compile();

    controller = module.get<ConfigTotalController>(ConfigTotalController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
