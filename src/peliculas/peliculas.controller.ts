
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
import { PeliculasService } from './peliculas.service.js';
import { CreatePeliculaDto } from './dto/create-pelicula.dto.js';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto.js';
import { AsignarGenerosDto } from './dto/asignar-generos.dto.js';

@ApiTags('Películas')
@Controller('peliculas')
export class PeliculasController {
  constructor(
    private readonly peliculasService: PeliculasService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear una película' })
  @ApiResponse({ status: 201, description: 'Película creada' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 404, description: 'Género no encontrado' })
  create(@Body() createPeliculaDto: CreatePeliculaDto) {
    return this.peliculasService.create(createPeliculaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar películas con sus géneros' })
  @ApiResponse({ status: 200, description: 'Lista de películas' })
  findAll() {
    return this.peliculasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una película por ID' })
  @ApiResponse({ status: 200, description: 'Película encontrada' })
  @ApiResponse({ status: 400, description: 'ID inválido' })
  @ApiResponse({ status: 404, description: 'Película no encontrada' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.peliculasService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una película' })
  @ApiResponse({ status: 200, description: 'Película actualizada' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 404, description: 'Película no encontrada' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePeliculaDto: UpdatePeliculaDto,
  ) {
    return this.peliculasService.update(id, updatePeliculaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una película' })
  @ApiResponse({ status: 200, description: 'Película eliminada' })
  @ApiResponse({ status: 400, description: 'ID inválido' })
  @ApiResponse({ status: 404, description: 'Película no encontrada' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.peliculasService.remove(id);
  }

  @Post(':id/generos')
  @ApiOperation({ summary: 'Asignar géneros a una película' })
  @ApiResponse({ status: 201, description: 'Géneros asignados' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 404, description: 'Película o género no encontrado' })
  asignarGeneros(
    @Param('id', ParseIntPipe) id: number,
    @Body() asignarGenerosDto: AsignarGenerosDto,
  ) {
    return this.peliculasService.asignarGeneros(
      id,
      asignarGenerosDto,
    );
  }

  @Delete(':id/generos/:idGenero')
  @ApiOperation({ summary: 'Quitar un género de una película' })
  @ApiResponse({ status: 200, description: 'Género retirado' })
  @ApiResponse({ status: 400, description: 'ID inválido' })
  @ApiResponse({ status: 404, description: 'Película o género asociado no encontrado' })
  quitarGenero(
    @Param('id', ParseIntPipe) id: number,
    @Param('idGenero', ParseIntPipe) idGenero: number,
  ) {
    return this.peliculasService.quitarGenero(id, idGenero);
  }
}
