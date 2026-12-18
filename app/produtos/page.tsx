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
    
    // Dados para finalizar a compra
    const [nome, setNome] = useState('');
    const [estudante, setEstudante] = useState(false);
    const [cupao, setCupao] = useState('');
    const [respostaCompra, setRespostaCompra] = useState('');
    const [checkoutAberto, setCheckoutAberto] = useState(false);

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

    

        // Produtos existentes no carrinho
    const produtosNoCesto = cart.flatMap((artigo) => {
        const produto = data?.find((item) => item.id === artigo.id);

        return produto ? [{ ...artigo, produto }] : [];
    });

    // Quantidade total de unidades
    const quantidadeTotal = cart.reduce(
        (total, artigo) => total + artigo.quantidade,
        0
    );

    // Formatar preços
    function formatarPreco(preco: number) {
        return new Intl.NumberFormat('pt-PT', {
            style: 'currency',
            currency: 'EUR',
        }).format(preco);
    }

    // Preço total
    const precoTotal = produtosNoCesto.reduce(
        (total, artigo) =>
            total + Number(artigo.produto.price) * artigo.quantidade,
        0
    );


        function removerDoCesto(id: number, quantidadeRemover: number) {
        const artigo = cart.find((item) => item.id === id);

        if (!artigo) {
            return;
        }

        if (
            !Number.isInteger(quantidadeRemover) ||
            quantidadeRemover < 1 ||
            quantidadeRemover > artigo.quantidade
        ) {
            return;
        }

        const novaQuantidade = artigo.quantidade - quantidadeRemover;

        if (novaQuantidade === 0) {
            setCart(cart.filter((item) => item.id !== id));
        } else {
            setCart(
                cart.map((item) =>
                    item.id === id
                        ? { ...item, quantidade: novaQuantidade }
                        : item
                )
            );
        }
    }

        function solicitarRemocao(id: number) {
        const artigo = cart.find((item) => item.id === id);

        if (!artigo) {
            return;
        }

        const quantidade = prompt(
            `Quantas unidades pretende remover? (1 a ${artigo.quantidade})`
        );

        if (quantidade === null || quantidade.trim() === '') {
            return;
        }

        removerDoCesto(id, Number(quantidade));
    }

        function limparCesto() {
        setCart([]);
    }

async function finalizarCompra() {
    if (cart.length === 0) {
        setRespostaCompra('O cesto está vazio.');
        return;
    }

    if (nome.trim() === '') {
        setRespostaCompra('Introduza o seu nome.');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/buy`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                products: cart.flatMap((artigo) =>
                    Array(artigo.quantidade).fill(artigo.id)
                ),
                name: nome.trim(),
                student: estudante,
                coupon: cupao.trim(),
            }),
        });

        const resultado = await response.json();

        if (!response.ok) {
            throw new Error(
                resultado.message || 'Erro ao realizar a compra.'
            );
        }

        setRespostaCompra(
            `${resultado.message} Total: ${formatarPreco(Number(resultado.totalCost))}. Referência: ${resultado.reference}`
        );

        setCart([]);
        setNome('');
        setEstudante(false);
        setCupao('');

    } catch (error) {
        if (error instanceof Error) {
            setRespostaCompra(error.message);
        } else {
            setRespostaCompra('Erro ao realizar a compra.');
        }
    }
}

    return (
        <div className="loja-page">
                        
            <h1>Produtos</h1>

            <div className="flex flex-wrap gap-4 mb-4">

                <div>
                    <label htmlFor="pesquisa" className="block font-medium mb-1">
                        Procurar:
                    </label>

                    <input
                        id="pesquisa"
                        type="text"
                        placeholder="Pesquisar produtos..."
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

            <section className="bg-white rounded-xl shadow-md p-6 mt-8">

                <h2 className="text-2xl font-bold mb-4">
                    Cesto de compras
                </h2>

                <p className="mb-4">
                    Produtos no cesto: {quantidadeTotal}
                </p>

                {produtosNoCesto.length === 0 ? (
                    <p>O cesto está vazio.</p>
                ) : (
                    <ul className="space-y-3">
                        {produtosNoCesto.map((artigo) => (
                            <li
                                key={artigo.id}
                                className="flex flex-wrap items-center gap-3"
                            >
                                <span>
                                    {artigo.produto.title} — {artigo.quantidade} ×{' '}
                                    {formatarPreco(Number(artigo.produto.price))}
                                    {' = '}
                                    {formatarPreco(
                                        Number(artigo.produto.price) * artigo.quantidade
                                    )}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => solicitarRemocao(artigo.id)}
                                    className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700"
                                >
                                    Remover
                                </button>
                            </li>
                        ))}
                    </ul>
                )}

                <p className="mt-5 text-lg">
                    Total: <strong>{formatarPreco(precoTotal)}</strong>
                </p>

                                <button onClick={limparCesto}>
                    Limpar cesto
                </button>

                
<button
    type="button"
    onClick={limparCesto}
    disabled={cart.length === 0}
    className="mt-4 px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 disabled:opacity-50"
>
    Limpar cesto
</button>

<div className="mt-8 border-t pt-6">

    {!checkoutAberto ? (
        <button
            type="button"
            onClick={() => setCheckoutAberto(true)}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
            Finalizar compra
        </button>
    ) : (
        <>
            <h3 className="text-xl font-bold mb-4">
                Finalizar compra
            </h3>

            <div className="flex flex-wrap items-end gap-4">

                <div>
                    <label htmlFor="nome" className="block font-medium mb-1">
                        Nome:
                    </label>
                    <input
                        id="nome"
                        type="text"
                        value={nome}
                        onChange={(event) => setNome(event.target.value)}
                        placeholder="O seu nome"
                        className="border rounded-lg p-2"
                    />
                </div>

                <div className="flex items-center gap-2 pb-2">
                    <input
                        id="estudante"
                        type="checkbox"
                        checked={estudante}
                        onChange={(event) => setEstudante(event.target.checked)}
                    />
                    <label htmlFor="estudante">
                        Sou estudante:
                    </label>
                </div>

                <div>
                    <label htmlFor="cupao" className="block font-medium mb-1">
                        Cupão de desconto:
                    </label>
                    <input
                        id="cupao"
                        type="text"
                        value={cupao}
                        onChange={(event) => setCupao(event.target.value)}
                        placeholder="Código do cupão"
                        className="border rounded-lg p-2"
                    />
                </div>

                <button
                    type="button"
                    onClick={finalizarCompra}
                    className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Comprar
                </button>

            </div>

            {respostaCompra && (
                <p className="mt-4 font-medium">
                    {respostaCompra}
                </p>
            )}
        </>
    )}

</div>


            </section>
        </div>
    );
}