
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateFuncionDto } from './dto/create-funcione.dto.js';
import { UpdateFuncionDto } from './dto/update-funcione.dto.js';
import { Funcion } from './entities/funcione.entity.js';
import { Sala } from '../salas/entities/sala.entity.js';
import { Pelicula } from '../peliculas/entities/pelicula.entity.js';

@Injectable()
export class FuncionesService {
  constructor(
    @InjectRepository(Funcion)
    private readonly funcionRepository: Repository<Funcion>,

    @InjectRepository(Sala)
    private readonly salaRepository: Repository<Sala>,

    @InjectRepository(Pelicula)
    private readonly peliculaRepository: Repository<Pelicula>,
  ) { }

  private async validarSala(idSala: number): Promise<Sala> {
    const sala = await this.salaRepository.findOne({
      where: { idSala },
    });

    if (!sala) {
      throw new NotFoundException(
        `La sala con id ${idSala} no existe`,
      );
    }

    return sala;
  }

  private async validarPelicula(
    idPelicula: number,
  ): Promise<Pelicula> {
    const pelicula = await this.peliculaRepository.findOne({
      where: { idPelicula },
    });

    if (!pelicula) {
      throw new NotFoundException(
        `La película con id ${idPelicula} no existe`,
      );
    }

    return pelicula;
  }

  async create(
    createFuncionDto: CreateFuncionDto,
  ): Promise<Funcion> {
    await this.validarSala(createFuncionDto.idSala);

    await this.validarPelicula(
      createFuncionDto.idPelicula,
    );

    const funcion = this.funcionRepository.create({
      ...createFuncionDto,
      fechaHora: new Date(createFuncionDto.fechaHora),
    });

    const guardada = await this.funcionRepository.save(funcion);

    return this.findOne(guardada.idFuncion);
  }

  async findAll(): Promise<Funcion[]> {
    return await this.funcionRepository.find({
      relations: {
        sala: true,
        pelicula: true,
      },
    });
  }


  async findOne(id: number): Promise<Funcion> {
    const funcion = await this.funcionRepository.findOne({
      where: {
        idFuncion: id,
      },
      relations: {
        sala: true,
        pelicula: true,
        boletos: true,
      },
    });

    if (!funcion) {
      throw new NotFoundException(
        `La función con id ${id} no existe`,
      );
    }

    return funcion;
  }


  async update(
    id: number,
    updateFuncionDto: UpdateFuncionDto,
  ): Promise<Funcion> {
    const funcion = await this.findOne(id);

    const { idSala, idPelicula, fechaHora, precio } =
      updateFuncionDto;

    if (idSala !== undefined) {
      await this.validarSala(idSala);
    }

    if (idPelicula !== undefined) {
      await this.validarPelicula(idPelicula);
    }

    await this.funcionRepository.save({
      idFuncion: funcion.idFuncion,
      ...(idSala !== undefined && { idSala }),
      ...(idPelicula !== undefined && { idPelicula }),
      ...(fechaHora !== undefined && {
        fechaHora: new Date(fechaHora),
      }),
      ...(precio !== undefined && { precio }),
    });

    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.funcionRepository.softDelete(id);

    return {
      message: `La función con id ${id} fue eliminada correctamente`,
    };
  }
}
