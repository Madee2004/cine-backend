
import {
    Entity,
    Column,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
    ManyToOne,
    JoinColumn,
    OneToMany,
} from 'typeorm';
import { Sala } from '../../salas/entities/sala.entity.js';
import { Pelicula } from '../../peliculas/entities/pelicula.entity.js';
import type { Relation } from 'typeorm';
import { Boleto } from '../../boletos/entities/boleto.entity.js';

@Entity('funcion')
export class Funcion {
    @PrimaryGeneratedColumn()
    idFuncion: number;

    @Column({ type: 'int' })
    idSala: number;

    @Column({ type: 'int' })
    idPelicula: number;

    @ManyToOne(() => Sala, (sala) => sala.funciones, {
        nullable: false,
    })
    @JoinColumn({ name: 'idSala' })
    sala: Relation<Sala>;

    @ManyToOne(
        () => Pelicula,
        (pelicula) => pelicula.funciones,
        { nullable: false },
    )
    @JoinColumn({ name: 'idPelicula' })
    pelicula: Relation<Pelicula>;

    @Column({ type: 'timestamptz' })
    fechaHora: Date;

    @Column({
        type: 'decimal',
        precision: 10,
        scale: 2,
        transformer: {
            to: (value: number) => value,
            from: (value: string) => Number(value),
        },
    })
    precio: number;

    @OneToMany(() => Boleto, (boleto) => boleto.funcion)
    boletos: Relation<Boleto[]>;

    @CreateDateColumn()
    creadoEn: Date;

    @UpdateDateColumn()
    actualizadoEn: Date;

    @DeleteDateColumn()
    eliminadoEn: Date | null;
}
