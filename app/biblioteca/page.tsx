
'use client';

import { useState } from 'react';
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

    const [search, setSearch] = useState('');
    const [sortOption, setSortOption] = useState('default');

    if (isLoading) {
        return <p>A carregar livros...</p>;
    }

    if (error) {
        return <p>Erro: {error.message}</p>;
    }

    const filteredData = data?.filter((livro) =>
        livro.titulo.toLowerCase().includes(search.toLowerCase())
    ) || [];

    const sortedData = [...filteredData].sort((a, b) => {
        switch (sortOption) {
            case 'nome-asc':
                return a.titulo.localeCompare(b.titulo);

            case 'nome-desc':
                return b.titulo.localeCompare(a.titulo);

            case 'genero-asc':
                return a.genero.localeCompare(b.genero);

            case 'genero-desc':
                return b.genero.localeCompare(a.genero);

            case 'ano-asc':
                return a.ano_publicacao - b.ano_publicacao;

            case 'ano-desc':
                return b.ano_publicacao - a.ano_publicacao;

            default:
                return 0;
        }
    });

    return (
        <div className="bg-white/90 rounded-xl shadow-md p-6">

            <h1 className="text-2xl font-bold mb-4">
                Biblioteca
            </h1>

            <div className="flex flex-wrap gap-4 mb-4">

                <div>
                    <label htmlFor="pesquisa" className="block font-medium mb-1">
                        Procurar:
                    </label>

                    <input
                        id="pesquisa"
                        type="text"
                        placeholder="Pesquisar livros..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        className="w-full border border-blue-500 rounded-lg px-3 py-2 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                <div>
                    <label htmlFor="ordenar" className="block font-medium mb-1">
                        Ordenar:
                    </label>

                    <select
                        id="ordenar"
                        value={sortOption}
                        onChange={(event) => setSortOption(event.target.value)}
                        className="w-full border border-blue-500 rounded-lg px-3 py-2 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                        <option value="default">Ordem original</option>
                        <option value="nome-asc">Nome crescente (A-Z)</option>
                        <option value="nome-desc">Nome decrescente (Z-A)</option>
                        <option value="genero-asc">Género (A-Z)</option>
                        <option value="genero-desc">Género (Z-A)</option>
                        <option value="ano-asc">Ano crescente</option>
                        <option value="ano-desc">Ano decrescente</option>
                    </select>
                </div>

            </div>

            <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
                {sortedData.map((livro) => (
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