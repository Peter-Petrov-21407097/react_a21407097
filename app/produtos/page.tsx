'use client';

import { useState, useEffect } from 'react';
import useSWR from 'swr';
import type { Product } from '@/models/interfaces';
import ProdutoCard from '@/app/componentes/ProdutoCard';

interface CartItem {
    id: number;
    quantidade: number;
}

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
    const [sortOption, setSortOption] = useState('default');
    const [cart, setCart] = useState<CartItem[]>([]);
    const [cartLoaded, setCartLoaded] = useState(false);

// Carregar o carrinho do localStorage
    useEffect(() => {
        const cartGuardado = localStorage.getItem('cesto');

        if (cartGuardado) {
            setCart(JSON.parse(cartGuardado));
        }

    setCartLoaded(true);
    }, []);

    // Guardar o carrinho sempre que for atualizado
    useEffect(() => {
        if (cartLoaded) {
            localStorage.setItem('cesto', JSON.stringify(cart));
        }
    }, [cart, cartLoaded]);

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

    const sortedData = [...filteredData].sort((a, b) => {
        switch (sortOption) {
            case 'nome-asc':
                return a.title.localeCompare(b.title);

            case 'nome-desc':
                return b.title.localeCompare(a.title);

            case 'preco-asc':
                return Number(a.price) - Number(b.price);

            case 'preco-desc':
                return Number(b.price) - Number(a.price);

            default:
                return 0;
        }
    });

        function adicionarAoCesto(id: number) {
        const produto = data?.find((item) => item.id === id);

        if (!produto) {
            return;
        }

        const artigoExistente = cart.find((artigo) => artigo.id === id);

        if (artigoExistente) {
            setCart(
                cart.map((artigo) =>
                    artigo.id === id
                        ? { ...artigo, quantidade: artigo.quantidade + 1 }
                        : artigo
                )
            );
        } else {
            setCart([
                ...cart,
                {
                    id: produto.id,
                    quantidade: 1,
                },
            ]);
        }
    }

    return (
        <div className="loja-page">
            <h1>Produtos</h1>

            <div className="flex flex-wrap gap-4 mb-4">

                <div>
                    <label htmlFor="pesquisa" className="block font-medium">
                        Procurar:
                    </label>

                    <input
                        id="pesquisa"
                        type="text"
                        placeholder="Pesquisar produtos..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="ordenar" className="block font-medium">
                        Ordenar:
                    </label>

                    <select
                        id="ordenar"
                        value={sortOption}
                        onChange={(event) => setSortOption(event.target.value)}
                    >
                        <option value="default">Ordem original</option>
                        <option value="nome-asc">Nome crescente (A-Z)</option>
                        <option value="nome-desc">Nome decrescente (Z-A)</option>
                        <option value="preco-asc">Preço crescente</option>
                        <option value="preco-desc">Preço decrescente</option>
                    </select>
                </div>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {sortedData.map((produto) => (
                    <ProdutoCard
                        key={produto.id}
                        produto={produto}
                        onAdicionar={adicionarAoCesto}
                    />
                ))}
            </div>
        </div>
    );
}