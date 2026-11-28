
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
import { AsignarGenerosDto } from './dto/asignar-generos.dto.js';
import { Pelicula } from './entities/pelicula.entity.js';
import { Genero } from '../generos/entities/genero.entity.js';

@Injectable()
export class PeliculasService {
  constructor(
    @InjectRepository(Pelicula)
    private readonly peliculaRepository: Repository<Pelicula>,

    @InjectRepository(Genero)
    private readonly generoRepository: Repository<Genero>,
  ) { }

  private async validarGeneros(
    ids: number[],
  ): Promise<Genero[]> {
    if (ids.length === 0) {
      return [];
    }

    const generos = await this.generoRepository.find({
      where: {
        idGenero: In(ids),
      },
    });

    const encontrados = new Set(
      generos.map((genero) => genero.idGenero),
    );

    const faltantes = ids.filter(
      (id) => !encontrados.has(id),
    );

    if (faltantes.length > 0) {
      throw new NotFoundException(
        `Los géneros con id ${faltantes.join(', ')} no existen`,
      );
    }

    return generos;
  }

  async create(
    createPeliculaDto: CreatePeliculaDto,
  ): Promise<Pelicula> {
    const { idGeneros, ...datos } = createPeliculaDto;

    const generos = await this.validarGeneros(
      idGeneros ?? [],
    );

    const pelicula = this.peliculaRepository.create({
      ...datos,
      generos,
    });

    return await this.peliculaRepository.save(pelicula);
  }

  async findAll(): Promise<Pelicula[]> {
    return await this.peliculaRepository.find({
      relations: {
        generos: true,
      },
    });
  }


async findOne(id: number): Promise<Pelicula> {
  const pelicula = await this.peliculaRepository.findOne({
    where: {
      idPelicula: id,
    },
    relations: {
      generos: true,
      funciones: true,
    },
  });

  if (!pelicula) {
    throw new NotFoundException(
      `La película con id ${id} no existe`,
    );
  }

  return pelicula;
}


  async update(
    id: number,
    updatePeliculaDto: UpdatePeliculaDto,
  ): Promise<Pelicula> {
    await this.findOne(id);

    await this.peliculaRepository.save({
      idPelicula: id,
      ...updatePeliculaDto,
    });

    return await this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.peliculaRepository.softDelete(id);

    return {
      message: `La película con id ${id} fue eliminada correctamente`,
    };
  }

  async asignarGeneros(
    id: number,
    asignarGenerosDto: AsignarGenerosDto,
  ): Promise<Pelicula> {
    const pelicula = await this.findOne(id);

    const nuevosGeneros = await this.validarGeneros(
      asignarGenerosDto.idGeneros,
    );

    const actuales = new Set(
      pelicula.generos.map((genero) => genero.idGenero),
    );

    const idsNuevos = nuevosGeneros
      .filter((genero) => !actuales.has(genero.idGenero))
      .map((genero) => genero.idGenero);

    if (idsNuevos.length > 0) {
      await this.peliculaRepository
        .createQueryBuilder()
        .relation(Pelicula, 'generos')
        .of(id)
        .add(idsNuevos);
    }

    return await this.findOne(id);
  }

  async quitarGenero(
    id: number,
    idGenero: number,
  ): Promise<Pelicula> {
    const pelicula = await this.findOne(id);

    const existe = pelicula.generos.some(
      (genero) => genero.idGenero === idGenero,
    );

    if (!existe) {
      throw new NotFoundException(
        `El género con id ${idGenero} no está asignado a la película`,
      );
    }

    await this.peliculaRepository
      .createQueryBuilder()
      .relation(Pelicula, 'generos')
      .of(id)
      .remove(idGenero);

    return await this.findOne(id);
  }
}
