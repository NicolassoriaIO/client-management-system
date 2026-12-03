import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import type { Repository } from "typeorm";
import { Cliente } from "./entities/cliente.entity.js";
import type { CreateClienteDto } from "./dto/create-cliente.dto.js";

@Injectable()
export class ClienteService{
  constructor(
    @InjectRepository(Cliente)
    private readonly clientesRepository : Repository<Cliente>,
  ){}
  listar(): Promise<Cliente[]> {
    return this.clientesRepository.find();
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

}
