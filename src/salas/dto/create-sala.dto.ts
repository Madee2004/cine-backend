import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  IsIn,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSalaDto {
  @ApiProperty({ example: 'Sala 1' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({ example: 120 })
  @IsInt()
  @Min(1)
  capacidad: number;

  @ApiProperty({
    example: '2D',
    enum: ['2D', '3D', 'IMAX'],
  })
  @IsString()
  @IsIn(['2D', '3D', 'IMAX'])
  tipo: string;
}
