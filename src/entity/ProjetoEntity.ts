import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity("projeto")
export class ProjetoEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column({ type: "text" })
  descricao: string;

  @Column()
  responsavel: string;

  @Column()
  secretaria: string;

  @Column()
  municipio: string;

  @Column()
  eixo: string;

  @Column()
  acaoestrategica: string;

  @Column()
  categoria: string;

  @Column()
  tipo: string;

  @Column({ default: true })
  ativo: boolean;

  @Column()
  ano: number;

  @Column({ type: "numeric" })
  valorglobal: number;

  @Column({ type: "numeric" })
  valorfinanceiro: number;

  @Column({ type: "date" })
  prazoinicial: Date;

  @Column({ type: "date" })
  prazofinal: Date;

  @Column({ type: "date" })
  datacriacao: Date;

  @Column({ type: "date" })
  ultimaatualizacao: Date;

  @Column()
  prioridade: string;

  @Column()
  status: string;
}
