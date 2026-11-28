
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToMany,
} from 'typeorm';

import type { Relation } from 'typeorm';
import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';

@Entity('genero')
export class Genero {
  @PrimaryGeneratedColumn()
  idGenero: number;

  @Column()
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  @ManyToMany(() => Pelicula, (pelicula) => pelicula.generos)
  peliculas: Relation<Pelicula[]>;

  @CreateDateColumn()
  creadoEn: Date;

  @UpdateDateColumn()
  actualizadoEn: Date;

  @DeleteDateColumn()
  eliminadoEn: Date | null;
}
