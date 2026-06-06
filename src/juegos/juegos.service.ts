import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Juego } from './juego.entity';

@Injectable()
export class JuegosService {
constructor(
    @InjectRepository(Juego)
    private readonly juegoRepository: Repository<Juego>,
  ) {}

   async findAll(): Promise<Juego[]> {
    return this.juegoRepository.find();
  }

  async findOne(id: number): Promise<Juego> {
    const juego = await this.juegoRepository.findOneBy({ id });
    if (!juego) {
      throw new NotFoundException(`Juego con id ${id} no encontrado`);
    }
    return juego;
  }

  async create(input: Partial<Juego>): Promise<Juego> {
    const juego = this.juegoRepository.create(input);
    return this.juegoRepository.save(juego);
  }

  // PUT — reemplaza todos los campos
  async update(id: number, input: Partial<Juego>): Promise<Juego> {
    const juego = await this.findOne(id);
    Object.assign(juego, input);
    return this.juegoRepository.save(juego);
  }

  // PATCH — actualiza solo los campos enviados
  async patch(id: number, input: Partial<Juego>): Promise<Juego> {
    const juego = await this.findOne(id);
    Object.assign(juego, input);
    return this.juegoRepository.save(juego);
  }

  async remove(id: number): Promise<void> {
    const juego = await this.findOne(id);
    await this.juegoRepository.remove(juego);
  }

}



  // private juegos: Juego[] = [
  //   { id: 1, titulo: "The Legend of Zelda", genero: "Aventura", precio: 59.99 },
  //   { id: 2, titulo: "FIFA 26",             genero: "Deportes",  precio: 69.99 },
  //   { id: 3, titulo: "Minecraft",           genero: "Sandbox",   precio: 29.99 },
  //   { id: 4, titulo: "Cyberpunk 2077",      genero: "RPG",       precio: 39.99 },
  // ];
 
  // // Método que devuelve todos los juegos
  // findAll(): Juego[] {
  //   return this.juegos;
  // }

  // findOne(id:number) {
  //   const juego = this.juegos.find((juego) => juego.id === Number(id));
  //   return juego;
  // }

  
  // create( input: Juego) {
  //   this.juegos.push(input);
  // }

  // delete(id: number) {
  //   const juego = this.juegos.find((juego) => juego.id === Number(id));
  //   if (juego) {
  //     this.juegos = this.juegos.filter((j) => j.id !== Number(id));
      
  //     return `Juego con id ${id} eliminado`;
  //   }else {
  //       return "Juego no encontrado";
  //   }
  // }

  // update(id: number, input: UpdateJuegoDto) {
  //   const juego = this.juegos.find((juego) => juego.id === Number(id));
  //   if (juego) {
  //     Object.assign(juego, input);
  //     return juego;
  //   } else {
  //     return "Juego no encontrado";
  //   }
  // }