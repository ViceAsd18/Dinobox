import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Usuario } from 'src/usuarios/entities/usuario.entity';

@Entity('encomienda')
export class Encomienda {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 12, unique: true })
  codigo_seguimiento: string;

  @Column({ type: 'varchar', length: 100 })
  nombre_remiyente: string;

  @Column({ type: 'varchar', length: 100 })
  nombre_destinatario: string;

  @Column({ type: 'varchar', length: 255 })
  direccion_destino: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  descripcion: string;

  @Column({
    type: 'enum',
    enum: ['En Recepción', 'En Despacho', 'En Tránsito', 'Entregado'],
    default: 'En Recepción',
  })
  estado: string;

  @ManyToOne(() => Usuario, (usuario) => usuario.ecomienda)
  usuario: Usuario;
}
