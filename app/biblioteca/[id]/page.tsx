'use client';

import { Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import useSWR from 'swr';
import type { LivroDetalhe } from '@/models/interfaces';
import LivroDetalheComponente from '@/app/componentes/LivroDetalhe';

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
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
            <LivroDetalheComponente livro={data} />

            <button
                type="button"
                onClick={() => router.push('/biblioteca')}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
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