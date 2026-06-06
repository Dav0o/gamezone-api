import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JuegosController } from './juegos.controller';
import { JuegosService } from './juegos.service';
import { Juego } from './juego.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Juego])],
  controllers: [JuegosController],
  providers: [JuegosService],
})
export class JuegosModule {}
