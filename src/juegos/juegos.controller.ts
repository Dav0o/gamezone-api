import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { Juego, JuegosService } from './juegos.service';
import { UpdateJuegoDto } from './dto/update-juego.dto';

@Controller('juegos')
export class JuegosController {
  constructor(private readonly juegosService: JuegosService) {}
//  CRUD Create Read Update Delete
  @Get()
  findAll() {
    return this.juegosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
  return this.juegosService.findOne(id);
  }

  @Post()
  create(@Body() input: any) {
    this.juegosService.create(input);
    return input;
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() input: UpdateJuegoDto) {
    return this.juegosService.update(id, input);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.juegosService.delete(id);
  }
  
}
