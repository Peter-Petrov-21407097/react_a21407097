import type { LivroDetalhe } from '@/models/interfaces';

interface LivroDetalheProps {
    livro: LivroDetalhe;
}

export default function LivroDetalhe({ livro }: LivroDetalheProps) {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <h1 className="text-2xl font-bold mb-4">
                {livro.titulo}
            </h1>

            <p className="mb-2">
                <strong>Género:</strong> {livro.genero}
            </p>

            <p className="mb-4">
                <strong>Ano de publicação:</strong> {livro.ano_publicacao}
            </p>

            <h2 className="text-xl font-bold mb-2">
                Excerto
            </h2>

            <p className="mb-4">
                {livro.excerto}
            </p>

            <h2 className="text-xl font-bold mb-2">
                Autor
            </h2>

            <p>
                {livro.autor.nome}
            </p>

            <p>
                <strong>Ano de nascimento:</strong> {livro.autor.ano_nascimento}
            </p>

            <p>
                <strong>Nacionalidade:</strong> {livro.autor.nacionalidade}
            </p>
        </div>
    );
}