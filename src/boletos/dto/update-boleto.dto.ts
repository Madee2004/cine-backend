
import { PartialType, OmitType } from '@nestjs/swagger';
import { CreateBoletoDto } from './create-boleto.dto.js';

export class UpdateBoletoDto extends PartialType(
  OmitType(
    CreateBoletoDto,
    ['idFuncion', 'idCliente'] as const,
  ),
  { skipNullProperties: false },
) {}
