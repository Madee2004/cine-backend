
import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
    OneToMany,
} from 'typeorm';
import { Funcion } from '../../funciones/entities/funcione.entity.js';
import type { Relation } from 'typeorm';

@Entity('sala')
export class Sala {
    @PrimaryGeneratedColumn()
    idSala: number;

    @Column()
    nombre: string;

    @Column({ type: 'int' })
    capacidad: number;

    @Column({
        type: 'enum',
        enum: ['2D', '3D', 'IMAX'],
    })
    tipo: string;

    @OneToMany(() => Funcion, (funcion) => funcion.sala)
    funciones: Relation<Funcion[]>;

    @CreateDateColumn()
    creadoEn: Date;

    @UpdateDateColumn()
    actualizadoEn: Date;

    @DeleteDateColumn()
    eliminadoEn: Date | null;
}
