
import { PartialType } from '@nestjs/swagger';
import { CreateFuncionDto } from './create-funcione.dto.js';

export class UpdateFuncionDto extends PartialType(
  CreateFuncionDto,
  { skipNullProperties: false },
) {}
