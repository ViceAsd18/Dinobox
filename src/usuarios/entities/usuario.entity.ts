import {
  Column,
  Entity,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Rol } from 'src/roles/entities/rol.entity';
import { Encomienda } from 'src/encomienda/entities/encomienda.entity';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 100 })
  password: string;

  @ManyToOne(() => Rol, (rol) => rol.usuarios)
  rol: Rol;

  @OneToOne(() => Encomienda, (encomienda) => encomienda.usuario)
  ecomienda: Encomienda;
}
