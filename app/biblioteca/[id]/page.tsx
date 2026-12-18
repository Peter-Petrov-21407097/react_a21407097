
'use client';

import { Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import useSWR from 'swr';
import type { LivroDetalhe } from '@/models/interfaces';

const API_URL = 'https://bib.pw.deisi.ulusofona.pt/api';

const fetcher = async (url: string): Promise<LivroDetalhe> => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Erro ao carregar o livro.');
    }

    return response.json();
};

function LivroConteudo() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();

    const { data, error, isLoading } = useSWR<LivroDetalhe>(
        `${API_URL}/livros/${id}/`,
        fetcher
    );

    if (isLoading) {
        return <p>A carregar livro...</p>;
    }

    if (error) {
        return <p>Erro: {error.message}</p>;
    }

    if (!data) {
        return <p>Livro não encontrado.</p>;
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="bg-white rounded-xl shadow-md p-6">
                <h1 className="text-2xl font-bold mb-4">
                    {data.titulo}
                </h1>

                <p>
                    <strong>Género:</strong> {data.genero}
                </p>

                <p>
                    <strong>Ano de publicação:</strong> {data.ano_publicacao}
                </p>

                <h2 className="text-xl font-bold mt-6 mb-2">
                    Excerto
                </h2>

                <p>{data.excerto}</p>

                <h2 className="text-xl font-bold mt-6 mb-2">
                    Autor
                </h2>

                <p>
                    <strong>Nome:</strong> {data.autor.nome}
                </p>

                <p>
                    <strong>Ano de nascimento:</strong> {data.autor.ano_nascimento}
                </p>

                <p>
                    <strong>Nacionalidade:</strong> {data.autor.nacionalidade}
                </p>
            </div>

            <button
                type="button"
                onClick={() => router.push('/biblioteca')}
                className="bg-white rounded-lg shadow px-4 py-2 hover:bg-gray-100"
            >
                Voltar à biblioteca
            </button>
        </div>
    );
}

export default function LivroPage() {
    return (
        <Suspense fallback={<p>A carregar livro...</p>}>
            <LivroConteudo />
        </Suspense>
    );
}
