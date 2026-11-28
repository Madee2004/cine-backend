
import {
  IsInt,
  IsNumber,
  Min,
  Max,
  ValidateIf,
} from 'class-validator';

import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

export class CreateBoletoDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idFuncion: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idCliente: number;

  @ApiProperty({ example: 15 })
  @IsInt()
  @Min(1)
  numeroAsiento: number;

  @ApiPropertyOptional({
    example: 40,
    description: 'Si se omite, se utiliza el precio de la función',
  })
  @ValidateIf((_, value) => value !== undefined)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(99999999.99)
  precioPagado?: number;
}
