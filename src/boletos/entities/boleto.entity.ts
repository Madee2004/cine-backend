
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';

import type { Relation } from 'typeorm';
import { Funcion } from '../../funciones/entities/funcione.entity.js';
import { Cliente } from '../../clientes/entities/cliente.entity.js';

@Entity('boleto')
@Index(
  'UQ_boleto_asiento_activo',
  ['idFuncion', 'numeroAsiento'],
  {
    unique: true,
    where: '"eliminadoEn" IS NULL',
  },
)
export class Boleto {
  @PrimaryGeneratedColumn()
  idBoleto: number;

  @Column({ type: 'int' })
  idFuncion: number;

  @Column({ type: 'int' })
  idCliente: number;

  @Column({ type: 'int' })
  numeroAsiento: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    transformer: {
      to: (value: number) => value,
      from: (value: string) => Number(value),
    },
  })
  precioPagado: number;

  @ManyToOne(
    () => Funcion,
    (funcion) => funcion.boletos,
    { nullable: false },
  )
  @JoinColumn({ name: 'idFuncion' })
  funcion: Relation<Funcion>;

  @ManyToOne(
    () => Cliente,
    (cliente) => cliente.boletos,
    { nullable: false },
  )
  @JoinColumn({ name: 'idCliente' })
  cliente: Relation<Cliente>;

  @CreateDateColumn()
  creadoEn: Date;

  @UpdateDateColumn()
  actualizadoEn: Date;

  @DeleteDateColumn()
  eliminadoEn: Date | null;
}
