import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LivroDto{
    @IsString()
    //IsNotEmpty é um decorador do class-validator que garante que
    //  o campo não seja vazio.
    @IsNotEmpty({ message: "O título do livro é obrigatório" })
    titulo: string;

    @IsString()
    @IsNotEmpty ({ message: "O autor do livro é obrigatório" })
    @MinLength(3, { message: "O título do livro deve conter pelo menos 3 caracteres" })
    autor: string;

    @IsNotEmpty({ message: "O preço do livro é obrigatório" })
    @IsNotEmpty({ message: "O preço do livro deve ser um número" })
    preco: number;

    @IsString()
    @IsNotEmpty({ message: "O gênero do livro é obrigatório" })
    genero: string;
 }