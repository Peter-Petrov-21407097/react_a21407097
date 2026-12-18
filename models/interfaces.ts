
export interface Rating {
    rate: number;
    count: number;
}

export interface Product {
    id: number;
    title: string;
    price: string;
    description: string;
    category: string;
    image: string | null;
    rating: Rating;
}

export interface Autor {
    id: number;
    nome: string;
    ano_nascimento: number;
    nacionalidade: string;
}

export interface Livro {
    id: number;
    titulo: string;
    genero: string;
    ano_publicacao: number;
}

export interface AutorDetalhe extends Autor {
    livros: Livro[];
}

export interface LivroDetalhe extends Livro {
    excerto: string;
    autor: Autor;
}

export interface LivroDetalhe extends Livro {
    excerto: string;
    autor: Autor;
}