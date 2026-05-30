import { Injectable, Param } from "@nestjs/common";
import { UpdateJuegoDto } from "./dto/update-juego.dto";
 
// Definimos la estructura de un juego
export interface Juego {
  id: number;
  titulo: string;
  genero: string;
  precio: number;
}
 
@Injectable()
export class JuegosService {

  private juegos: Juego[] = [
    { id: 1, titulo: "The Legend of Zelda", genero: "Aventura", precio: 59.99 },
    { id: 2, titulo: "FIFA 26",             genero: "Deportes",  precio: 69.99 },
    { id: 3, titulo: "Minecraft",           genero: "Sandbox",   precio: 29.99 },
    { id: 4, titulo: "Cyberpunk 2077",      genero: "RPG",       precio: 39.99 },
  ];
 
  // Método que devuelve todos los juegos
  findAll(): Juego[] {
    return this.juegos;
  }

  findOne(id:number) {
    const juego = this.juegos.find((juego) => juego.id === Number(id));
    return juego;
  }

  
  create( input: Juego) {
    this.juegos.push(input);
  }

  delete(id: number) {
    const juego = this.juegos.find((juego) => juego.id === Number(id));
    if (juego) {
      this.juegos = this.juegos.filter((j) => j.id !== Number(id));
      
      return `Juego con id ${id} eliminado`;
    }else {
        return "Juego no encontrado";
    }
  }

  update(id: number, input: UpdateJuegoDto) {
    const juego = this.juegos.find((juego) => juego.id === Number(id));
    if (juego) {
      Object.assign(juego, input);
      return juego;
    } else {
      return "Juego no encontrado";
    }
  }

}