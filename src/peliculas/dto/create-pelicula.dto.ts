
import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  IsIn,
  IsArray,
  IsOptional,
  ArrayUnique,
} from 'class-validator';
import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

export class CreatePeliculaDto {
  @ApiProperty({ example: 'Interestelar' })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty({
    example: 'Un grupo de astronautas viaja por el espacio.',
  })
  @IsString()
  @IsNotEmpty()
  sinopsis: string;

  @ApiProperty({ example: 169 })
  @IsInt()
  @Min(1)
  duracionMin: number;

  @ApiProperty({
    example: '+13',
    enum: ['ATP', '+13', '+18'],
  })
  @IsString()
  @IsIn(['ATP', '+13', '+18'])
  clasificacion: string;

  @ApiPropertyOptional({
    example: [4, 5],
    type: [Number],
  })
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  @Min(1, { each: true })
  idGeneros?: number[];
}
