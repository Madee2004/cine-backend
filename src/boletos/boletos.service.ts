
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import {
  Repository,
  Not,
  QueryFailedError,
} from 'typeorm';

import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';
import { Boleto } from './entities/boleto.entity.js';
import { Funcion } from '../funciones/entities/funcione.entity.js';
import { Cliente } from '../clientes/entities/cliente.entity.js';

@Injectable()
export class BoletosService {
  constructor(
    @InjectRepository(Boleto)
    private readonly boletoRepository: Repository<Boleto>,

    @InjectRepository(Funcion)
    private readonly funcionRepository: Repository<Funcion>,

    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  private async validarFuncion(
    idFuncion: number,
  ): Promise<Funcion> {
    const funcion = await this.funcionRepository.findOne({
      where: { idFuncion },
      relations: {
        sala: true,
      },
    });

    if (!funcion) {
      throw new NotFoundException(
        `La función con id ${idFuncion} no existe`,
      );
    }

    if (!funcion.sala || funcion.sala.eliminadoEn) {
      throw new NotFoundException(
        `La sala de la función ${idFuncion} no está disponible`,
      );
    }

    return funcion;
  }

  private async validarCliente(
    idCliente: number,
  ): Promise<Cliente> {
    const cliente = await this.clienteRepository.findOne({
      where: { idCliente },
    });

    if (!cliente) {
      throw new NotFoundException(
        `El cliente con id ${idCliente} no existe`,
      );
    }

    return cliente;
  }

  private validarCapacidad(
    numeroAsiento: number,
    capacidad: number,
  ): void {
    if (numeroAsiento < 1 || numeroAsiento > capacidad) {
      throw new BadRequestException(
        `El número de asiento debe estar entre 1 y ${capacidad}`,
      );
    }
  }

  private async validarAsientoDisponible(
    idFuncion: number,
    numeroAsiento: number,
    idBoletoExcluir?: number,
  ): Promise<void> {
    const boleto = await this.boletoRepository.findOne({
      where: {
        idFuncion,
        numeroAsiento,
        ...(idBoletoExcluir !== undefined && {
          idBoleto: Not(idBoletoExcluir),
        }),
      },
    });

    if (boleto) {
      throw new BadRequestException(
        `El asiento ${numeroAsiento} ya está ocupado para la función ${idFuncion}`,
      );
    }
  }

  private manejarErrorPersistencia(
    error: unknown,
  ): never {
    if (error instanceof QueryFailedError) {
      const driverError = error.driverError as {
        code?: string;
        constraint?: string;
      };

      if (
        driverError.code === '23505' &&
        driverError.constraint === 'UQ_boleto_asiento_activo'
      ) {
        throw new BadRequestException(
          'El asiento ya está ocupado para esta función',
        );
      }
    }

    throw error;
  }

  async create(
    createBoletoDto: CreateBoletoDto,
  ): Promise<Boleto> {
    const funcion = await this.validarFuncion(
      createBoletoDto.idFuncion,
    );

    await this.validarCliente(
      createBoletoDto.idCliente,
    );

    this.validarCapacidad(
      createBoletoDto.numeroAsiento,
      funcion.sala.capacidad,
    );

    await this.validarAsientoDisponible(
      createBoletoDto.idFuncion,
      createBoletoDto.numeroAsiento,
    );

    const boleto = this.boletoRepository.create({
      ...createBoletoDto,
      precioPagado:
        createBoletoDto.precioPagado ?? funcion.precio,
    });

    try {
      const guardado = await this.boletoRepository.save(
        boleto,
      );

      return this.findOne(guardado.idBoleto);
    } catch (error) {
      this.manejarErrorPersistencia(error);
    }
  }

  async findAll(): Promise<Boleto[]> {
    return this.boletoRepository.find();
  }

  async findOne(id: number): Promise<Boleto> {
    const boleto = await this.boletoRepository.findOne({
      where: {
        idBoleto: id,
      },
      relations: {
        funcion: true,
        cliente: true,
      },
    });

    if (!boleto) {
      throw new NotFoundException(
        `El boleto con id ${id} no existe`,
      );
    }

    return boleto;
  }

  async update(
    id: number,
    updateBoletoDto: UpdateBoletoDto,
  ): Promise<Boleto> {
    const boleto = await this.findOne(id);

    const funcion = await this.validarFuncion(
      boleto.idFuncion,
    );

    await this.validarCliente(boleto.idCliente);

    const numeroAsiento =
      updateBoletoDto.numeroAsiento ??
      boleto.numeroAsiento;

    const precioPagado =
      updateBoletoDto.precioPagado ??
      boleto.precioPagado;

    this.validarCapacidad(
      numeroAsiento,
      funcion.sala.capacidad,
    );

    await this.validarAsientoDisponible(
      boleto.idFuncion,
      numeroAsiento,
      id,
    );

    try {
      await this.boletoRepository.save({
        idBoleto: id,
        numeroAsiento,
        precioPagado,
      });

      return this.findOne(id);
    } catch (error) {
      this.manejarErrorPersistencia(error);
    }
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.boletoRepository.softDelete(id);

    return {
      message: `El boleto con id ${id} fue anulado correctamente`,
    };
  }
}
