import{ Entity, Column, PrimaryGeneratedColumn } from 'typeorm';
@Entity({name: 'livros'})
export class Livro {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    titulo: string;

    @Column()
    autor: string;
//decimal é um tipo de dado numérico que pode armazenar números com casas 
// decimais, ou seja, números fracionários.
//precision é a quantidade total de dígitos que o número pode ter, incluindo os dígitos antes e depois da vírgula decimal.
    @Column('decimal', { precision: 10, scale: 2 })
    preco: number;
    
    @Column()
    genero: string;

}
