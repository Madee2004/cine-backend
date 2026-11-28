
import {
  IsEmail,
  IsString,
  IsNotEmpty,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'admin@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'CineDemo2026!',
    writeOnly: true,
  })
  @IsString()
  @IsNotEmpty()
  password: string;
}
