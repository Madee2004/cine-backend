
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToMany,
  JoinTable,
  OneToMany,
} from 'typeorm';
import { Genero } from '../../generos/entities/genero.entity.js';
import { Funcion } from '../../funciones/entities/funcione.entity.js';
import type { Relation } from 'typeorm';

@Entity('pelicula')
export class Pelicula {
  @PrimaryGeneratedColumn()
  idPelicula: number;

  @Column()
  titulo: string;

  @Column({ type: 'text' })
  sinopsis: string;

  @Column({ type: 'int' })
  duracionMin: number;

  @Column({
    type: 'enum',
    enum: ['ATP', '+13', '+18'],
  })
  clasificacion: string;

  @ManyToMany(() => Genero, (genero) => genero.peliculas)
  @JoinTable({
    name: 'pelicula_genero',
    joinColumn: {
      name: 'idPelicula',
      referencedColumnName: 'idPelicula',
    },
    inverseJoinColumn: {
      name: 'idGenero',
      referencedColumnName: 'idGenero',
    },
  })
  generos: Relation<Genero[]>;

  @OneToMany(
    () => Funcion,
    (funcion) => funcion.pelicula,
  )
  funciones: Relation<Funcion[]>;

  @CreateDateColumn()
  creadoEn: Date;

  @UpdateDateColumn()
  actualizadoEn: Date;

  @DeleteDateColumn()
  eliminadoEn: Date | null;
}
