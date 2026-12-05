
'use client';

import { Suspense } from 'react';
import { useParams, useRouter } from 'next/navigation';
import useSWR from 'swr';
import type { Product } from '@/models/interfaces';
import ProdutoDetalhe from '@/app/componentes/ProdutoDetalhe';

const API_URL = 'https://deisishop.pw.deisi.ulusofona.pt';

const fetcher = async (url: string): Promise<Product> => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Erro ao carregar o produto.');
    }

    return response.json();
};

function ProdutoConteudo() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();

    const { data, error, isLoading } = useSWR<Product>(
        `${API_URL}/products/${id}`,
        fetcher
    );

    if (isLoading) {
        return <p>A carregar produto...</p>;
    }

    if (error) {
        return <p>Erro: {error.message}</p>;
    }

    if (!data) {
        return <p>Produto não encontrado.</p>;
    }

    return (
        <div className="flex flex-col gap-4">
            <ProdutoDetalhe produto={data} />

            <button
                type="button"
                onClick={() => router.push('/produtos')}
                className="bg-white rounded-lg shadow px-4 py-2 hover:bg-gray-100"
            >
                Voltar aos produtos
            </button>
        </div>
    );
}

export default function ProdutoPage() {
    return (
        <Suspense fallback={<p>A carregar produto...</p>}>
            <ProdutoConteudo />
        </Suspense>
    );
}
