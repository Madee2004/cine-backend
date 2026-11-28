
import {
  Injectable,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Usuario } from './entities/usuario.entity.js';
import { RegisterDto } from '../auth/dto/register.dto.js';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  async create(dto: RegisterDto) {
    const email = dto.email.toLowerCase();

    const existente = await this.usuarioRepository.findOne({
      where: { email },
      withDeleted: true,
    });

    if (existente) {
      throw new ConflictException(
        'El correo electrónico ya está registrado',
      );
    }

    if (Buffer.byteLength(dto.password, 'utf8') > 72) {
      throw new BadRequestException(
        'La contraseña no puede superar los 72 bytes',
      );
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);

    const usuario = this.usuarioRepository.create({
      username: dto.username,
      email,
      password: passwordHash,
    });

    try {
      const guardado = await this.usuarioRepository.save(usuario);

      return {
        idUsuario: guardado.idUsuario,
        username: guardado.username,
        email: guardado.email,
        creadoEn: guardado.creadoEn,
      };
    } catch (error) {
      if (error instanceof QueryFailedError) {
        const driverError = error.driverError as {
          code?: string;
        };

        if (driverError.code === '23505') {
          throw new ConflictException(
            'El correo electrónico ya está registrado',
          );
        }
      }

      throw error;
    }
  }

  async findByEmail(email: string): Promise<Usuario | null> {
    return this.usuarioRepository
      .createQueryBuilder('usuario')
      .addSelect('usuario.password')
      .where('usuario.email = :email', {
        email: email.toLowerCase(),
      })
      .getOne();
  }
}
