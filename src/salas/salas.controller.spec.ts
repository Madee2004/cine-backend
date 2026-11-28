import { Test, TestingModule } from '@nestjs/testing';
import { SalasController } from './salas.controller.js';
import { SalasService } from './salas.service.js';

describe('SalasController', () => {
  let controller: SalasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SalasController],
      providers: [SalasService],
    }).compile();

    controller = module.get<SalasController>(SalasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
