import { Controller, Get } from "@nestjs/common";
import { ClienteService } from "./clientes.service.js";
import { Body } from "@nestjs/common";
import { Post } from "@nestjs/common";
import { CreateClienteDto } from "./dto/create-cliente.dto.js";
import { Param } from "@nestjs/common";
import { ParseIntPipe } from "@nestjs/common";
import { buscarClienteDto } from "./dto/buscar-cliente.dto.js";
import { Query } from "@nestjs/common";
import { Patch } from "@nestjs/common";
import { UpdateClienteDto } from "./dto/update-cliente.dto.js";

@Controller('clientes')
export class ClientesController{
  constructor(private readonly clientesService: ClienteService){}


  @Get()
  listar(@Query() filtros: buscarClienteDto){
    return this.clientesService.listar(filtros.nombre);
  }

  @Post()
  crear(@Body() datos: CreateClienteDto){
    return this.clientesService.crear(datos)
  }

  @Get(':id')
  detalle(@Param('id', ParseIntPipe) id: number){
    return this.clientesService.buscarPorId(id);
  }

  @Patch(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() datos: UpdateClienteDto,
  ){
    return this.clientesService.actualizar(id, datos);
  }
}
