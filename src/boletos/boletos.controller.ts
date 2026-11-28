
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';

import { BoletosService } from './boletos.service.js';
import { CreateBoletoDto } from './dto/create-boleto.dto.js';
import { UpdateBoletoDto } from './dto/update-boleto.dto.js';

@ApiTags('Boletos')
@Controller('boletos')
export class BoletosController {
  constructor(
    private readonly boletosService: BoletosService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Vender un boleto' })
  @ApiResponse({
    status: 201,
    description: 'Boleto vendido correctamente',
  })
  @ApiResponse({
    status: 400,
    description: 'Asiento ocupado o datos inválidos',
  })
  @ApiResponse({
    status: 404,
    description: 'Función o cliente no encontrado',
  })
  create(@Body() createBoletoDto: CreateBoletoDto) {
    return this.boletosService.create(createBoletoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los boletos' })
  @ApiResponse({
    status: 200,
    description: 'Lista de boletos',
  })
  findAll() {
    return this.boletosService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Obtener un boleto con su función y cliente',
  })
  @ApiResponse({
    status: 200,
    description: 'Boleto encontrado',
  })
  @ApiResponse({
    status: 400,
    description: 'ID inválido',
  })
  @ApiResponse({
    status: 404,
    description: 'Boleto no encontrado',
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.boletosService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un boleto' })
  @ApiResponse({
    status: 200,
    description: 'Boleto actualizado',
  })
  @ApiResponse({
    status: 400,
    description: 'Asiento ocupado o datos inválidos',
  })
  @ApiResponse({
    status: 404,
    description: 'Boleto o recurso relacionado no encontrado',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBoletoDto: UpdateBoletoDto,
  ) {
    return this.boletosService.update(
      id,
      updateBoletoDto,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Anular un boleto' })
  @ApiResponse({
    status: 200,
    description: 'Boleto anulado',
  })
  @ApiResponse({
    status: 400,
    description: 'ID inválido',
  })
  @ApiResponse({
    status: 404,
    description: 'Boleto no encontrado',
  })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.boletosService.remove(id);
  }
}
