
import {
  IsInt,
  Min,
  IsDateString,
  IsNumber,
  Max,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFuncionDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idSala: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idPelicula: number;

  @ApiProperty({
    example: '2026-12-05T18:00:00-04:00',
  })
  @IsDateString()
  fechaHora: string;

  @ApiProperty({ example: 35.50 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0.01)
  @Max(99999999.99)
  precio: number;
}
