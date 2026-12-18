
'use client';

import useSWR from 'swr';
import Link from 'next/link';
import type { Livro } from '@/models/interfaces';

const API_URL = 'https://bib.pw.deisi.ulusofona.pt/api';

const fetcher = async (url: string): Promise<Livro[]> => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Erro ao carregar os livros.');
    }

    return response.json();
};

export default function BibliotecaPage() {
    const { data, error, isLoading } = useSWR<Livro[]>(
        `${API_URL}/livros/`,
        fetcher
    );

    if (isLoading) {
        return <p>A carregar livros...</p>;
    }

    if (error) {
        return <p>Erro: {error.message}</p>;
    }

    return (
        <div className="bg-white/90 rounded-xl shadow-md p-6">
            <h1 className="text-2xl font-bold mb-6">
                Biblioteca
            </h1>

            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
                {data?.map((livro) => (
                    <div
                        key={livro.id}
                        className="bg-white rounded-xl shadow-md p-4 flex flex-col min-w-0 break-words text-center"
                    >
                        <h2 className="text-lg font-bold mb-3">
                            {livro.titulo}
                        </h2>

                        <p className="mb-2">
                            Género: {livro.genero}
                        </p>

                        <p className="mb-4">
                            Ano de publicação: {livro.ano_publicacao}
                        </p>

                        <Link
                            href={`/biblioteca/${livro.id}`}
                            className="mt-auto bg-blue-600 text-white rounded-lg px-4 py-2 text-center hover:bg-blue-700"
                        >
                            Detalhes
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
