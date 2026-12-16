
'use client';

import { useState } from 'react';
import useSWR from 'swr';
import Link from 'next/link';
import type { Autor } from '@/models/interfaces';

const API_URL = 'https://bib.pw.deisi.ulusofona.pt/api';

const fetcher = async (url: string): Promise<Autor[]> => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Erro ao carregar os autores.');
    }

    return response.json();
};

export default function BibliotecaPage() {
    const [nacionalidade, setNacionalidade] = useState('Todos');

    const { data, error, isLoading } = useSWR<Autor[]>(
        `${API_URL}/autores/`,
        fetcher
    );

    if (isLoading) {
        return <p>A carregar autores...</p>;
    }

    if (error) {
        return <p>Erro: {error.message}</p>;
    }

    const nacionalidades = [
        'Todos',
        ...Array.from(
            new Set(data?.map((autor) => autor.nacionalidade) || [])
        )
    ];

    const autoresFiltrados = data?.filter((autor) =>
        nacionalidade === 'Todos' ||
        autor.nacionalidade === nacionalidade
    );

    return (
        <div className="bg-white/90 rounded-xl shadow-md p-6">
            <h1 className="text-2xl font-bold mb-4">
                Biblioteca
            </h1>

            <div className="mb-6">
                <label
                    htmlFor="nacionalidade"
                    className="block font-medium mb-2"
                >
                    Filtrar por nacionalidade:
                </label>

                <select
                    id="nacionalidade"
                    value={nacionalidade}
                    onChange={(event) => setNacionalidade(event.target.value)}
                    className="border rounded-lg p-2"
                >
                    {nacionalidades.map((pais) => (
                        <option key={pais} value={pais}>
                            {pais}
                        </option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {autoresFiltrados?.map((autor) => (
                    <Link
                        key={autor.id}
                        href={`/biblioteca/${autor.id}`}
                        className="block bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition"
                    >
                        <h2 className="text-lg font-bold">
                            {autor.nome}
                        </h2>

                        <p>
                            Ano de nascimento: {autor.ano_nascimento}
                        </p>

                        <p>
                            Nacionalidade: {autor.nacionalidade}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
