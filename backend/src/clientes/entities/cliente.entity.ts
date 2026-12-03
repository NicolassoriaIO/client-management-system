import {Column ,Entity, PrimaryGeneratedColumn} from 'typeorm'

@Entity('clientes')
export class Cliente{
  @PrimaryGeneratedColumn()
  id!: number
  @Column()
  nombre!: string
  @Column()
  apellido!: string
  @Column({type: 'varchar', nullable: true })
  correo!: string | null
  @Column()
  telefono!: string
}
