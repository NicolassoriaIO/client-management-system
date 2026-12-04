import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import type { Repository } from "typeorm";
import { Cliente } from "./entities/cliente.entity.js";
import type { CreateClienteDto } from "./dto/create-cliente.dto.js";
import { Like } from "typeorm";
import type { UpdateClienteDto } from "./dto/update-cliente.dto.js";

@Injectable()
export class ClienteService{
  constructor(
    @InjectRepository(Cliente)
    private readonly clientesRepository : Repository<Cliente>,
  ){}
  listar(nombre?:string): Promise<Cliente[]> {
    const busqueda = nombre?.trim()

    if(!busqueda){
      return this.clientesRepository.find();
    }

    return this.clientesRepository.find({
      where: {nombre: Like(`%${busqueda}%`)},
    });

  }
  crear(datos: CreateClienteDto): Promise<Cliente>{
    const Cliente = this.clientesRepository.create({
      nombre: datos.nombre,
      apellido: datos.apellido,
      telefono: datos.telefono,
      correo: datos.correo ?? null,
    });
    return this.clientesRepository.save(Cliente);
  }

  async buscarPorId(id:number) : Promise<Cliente>{
    const cliente = await this.clientesRepository.findOneBy({id});

    if (cliente === null){
      throw new NotFoundException(`No existe un cliente con ID ${id}.`);
    }
    return cliente
  }

async actualizar(id: number, datos: UpdateClienteDto): Promise<Cliente>{
const cliente = await this.buscarPorId(id);

if(datos.nombre !== undefined){
  cliente.nombre = datos.nombre;
}

if(datos.apellido !== undefined){
  cliente.apellido = datos.apellido;
}

if(datos.telefono !== undefined){
  cliente.telefono = datos.telefono;
}

if(datos.correo !== undefined){
  cliente.correo = datos.correo;
}

return this.clientesRepository.save(cliente);
}

}
