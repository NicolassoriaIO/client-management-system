import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import type { Repository } from "typeorm";
import { Cliente } from "./entities/cliente.entity.js";

@Injectable()
export class ClienteService{
  constructor(
    @InjectRepository(Cliente)
    private readonly clientesRepository : Repository<Cliente>,
  ){}
  listar(): Promise<Cliente[]> {
    return this.clientesRepository.find();
  }
}
