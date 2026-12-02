import {Entity, PrimaryGeneratedColumn} from 'typeorm'
import { Column } from 'typeorm/browser'

@Entity('clientes')
export class Cliente{
  @PrimaryGeneratedColumn()
  id!: number
  @Column()
  nombre!: string
  apellido!: string
  correo!: string
  telefono!: number
}
