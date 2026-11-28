
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateClienteDto } from './dto/create-cliente.dto.js';
import { UpdateClienteDto } from './dto/update-cliente.dto.js';
import { Cliente } from './entities/cliente.entity.js';

@Injectable()
export class ClientesService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) { }

  async create(
    createClienteDto: CreateClienteDto,
  ): Promise<Cliente> {
    const cliente = this.clienteRepository.create(
      createClienteDto,
    );

    return await this.clienteRepository.save(cliente);
  }

  async findAll(): Promise<Cliente[]> {
    return await this.clienteRepository.find();
  }



  async findOne(id: number): Promise<Cliente> {
    const cliente = await this.clienteRepository.findOne({
      where: {
        idCliente: id,
      },
      relations: {
        boletos: {
          funcion: true,
        },
      },
    });

    if (!cliente) {
      throw new NotFoundException(
        `El cliente con id ${id} no existe`,
      );
    }

    return cliente;
  }



  async update(
    id: number,
    updateClienteDto: UpdateClienteDto,
  ): Promise<Cliente> {
    await this.findOne(id);

    await this.clienteRepository.save({
      idCliente: id,
      ...updateClienteDto,
    });

    return this.findOne(id);
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.clienteRepository.softDelete(id);

    return {
      message: `El cliente con id ${id} fue eliminado correctamente`,
    };
  }
}
