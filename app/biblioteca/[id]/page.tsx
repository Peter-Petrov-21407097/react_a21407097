
'use client';

import { Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import useSWR from 'swr';
import type { AutorDetalhe } from '@/models/interfaces';

const API_URL = 'https://bib.pw.deisi.ulusofona.pt/api';

const fetcher = async (url: string): Promise<AutorDetalhe> => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Erro ao carregar o autor.');
    }

    return response.json();
};

function AutorConteudo() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();

    const { data, error, isLoading } = useSWR<AutorDetalhe>(
        `${API_URL}/autores/${id}/`,
        fetcher
    );

    if (isLoading) {
        return <p>A carregar autor...</p>;
    }

    if (error) {
        return <p>Erro: {error.message}</p>;
    }

    if (!data) {
        return <p>Autor não encontrado.</p>;
    }

    return (
        <div className="bg-white/90 rounded-xl shadow-md p-6">
            <h1 className="text-2xl font-bold mb-4">
                {data.nome}
            </h1>

            <p>
                <strong>Ano de nascimento:</strong> {data.ano_nascimento}
            </p>

            <p>
                <strong>Nacionalidade:</strong> {data.nacionalidade}
            </p>

            <h2 className="text-xl font-bold mt-6 mb-4">
                Livros
            </h2>

            {data.livros.length === 0 ? (
                <p>Este autor não tem livros registados.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {data.livros.map((livro) => (
                        <div
                            key={livro.id}
                            className="bg-white rounded-xl shadow-md p-4"
                        >
                            <h3 className="font-bold text-lg">
                                {livro.titulo}
                            </h3>

                            <p>
                                Género: {livro.genero}
                            </p>

                            <p>
                                Ano de publicação: {livro.ano_publicacao}
                            </p>
                        </div>
                    ))}
                </div>
            )}

            <button
                type="button"
                onClick={() => router.push('/biblioteca')}
                className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
                Voltar aos autores
            </button>
        </div>
    );
}

export default function AutorPage() {
    return (
        <Suspense fallback={<p>A carregar autor...</p>}>
            <AutorConteudo />
        </Suspense>
    );
}
