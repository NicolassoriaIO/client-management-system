import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Cliente } from './entities/cliente.entity.js'
import { ClienteService } from './clientes.service.js'
import { ClientesController } from './clientes.controller.js'
@Module({
imports: [TypeOrmModule.forFeature([Cliente])],
providers: [ClienteService],
controllers: [ClientesController],

})
export class ClientesModule{}
