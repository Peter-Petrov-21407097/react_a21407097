
'use client';

import useSWR from 'swr';
import { Product } from '@/models/interfaces';
import ProdutoCard from '@/app/componentes/ProdutoCard';

const API_URL = 'https://deisishop.pw.deisi.ulusofona.pt';

const fetcher = async (url: string): Promise<Product[]> => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error('Erro ao carregar os produtos.');
    }

    return response.json();
};

export default function ProdutosPage() {
    const { data, error, isLoading } = useSWR<Product[]>(
        `${API_URL}/products`,
        fetcher
    );

    if (isLoading) {
        return <p>A carregar produtos...</p>;
    }

    if (error) {
        return <p>Erro: {error.message}</p>;
    }

    return (
        <div>
            <h1>Produtos</h1>

            {data && (
                <ul>
                    {data.map((produto) => (
                        <li key={produto.id}>
                            {produto.title}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
