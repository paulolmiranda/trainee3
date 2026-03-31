import { Column, Entity, PrimaryGeneratedColumn} from "typeorm";

@Entity()
export class Carro {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 100 })
    marca: string;

    @Column({ length: 100 })
    modelo: string;

    @Column({ length: 30 })
    cor: string;

    @Column({ type: 'int', nullable: true })
    ano: number;

    @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
    preco: number;
}
