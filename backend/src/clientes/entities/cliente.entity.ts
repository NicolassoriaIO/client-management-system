import {Entity, PrimaryGeneratedColumn} from 'typeorm'

@Entity('clientes')
export class Cliente{
  @PrimaryGeneratedColumn()
  id!: number
  nombre!: string
  apellido!: string
  correo!: string
  telefono!: number
}
