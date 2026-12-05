
'use client';

import { useState, useEffect } from 'react';
import useSWR from 'swr';
import type { Product } from '@/models/interfaces';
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

    const [search, setSearch] = useState('');
    const [filteredData, setFilteredData] = useState<Product[]>([]);

    useEffect(() => {
        if (data) {
            const resultado = data.filter((produto) =>
                produto.title.toLowerCase().includes(search.toLowerCase())
            );

            setFilteredData(resultado);
        }
    }, [search, data]);

    if (isLoading) {
        return <p>A carregar produtos...</p>;
    }

    if (error) {
        return <p>Erro: {error.message}</p>;
    }

    return (
        <div className="pagina-produtos">
            <h1>Produtos</h1>

            <input
                type="text"
                placeholder="Pesquisar produtos..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredData.map((produto) => (
                    <ProdutoCard
                        key={produto.id}
                        produto={produto}
                    />
                ))}
            </div>
        </div>
    );
}