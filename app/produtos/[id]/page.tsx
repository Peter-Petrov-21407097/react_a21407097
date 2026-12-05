
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Product } from '@/models/interfaces';

const API_URL = 'https://deisishop.pw.deisi.ulusofona.pt';

async function obterProduto(id: string): Promise<Product> {
    const response = await fetch(`${API_URL}/products/${id}`, {
        cache: 'no-store',
    });

    if (!response.ok) {
        notFound();
    }

    return response.json();
}

export default async function ProdutoPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const produto = await obterProduto(id);

    const imagem = produto.image
        ? produto.image.startsWith('http')
            ? produto.image
            : `${API_URL}/${produto.image.replace(/^\/+/, '')}`
        : null;

    const preco = new Intl.NumberFormat('pt-PT', {
        style: 'currency',
        currency: 'EUR',
    }).format(Number(produto.price));

    return (
        <div className="flex flex-col gap-5">
            <h1>{produto.title}</h1>

            {imagem && (
                <div className="relative w-full h-80">
                    <Image
                        src={imagem}
                        alt={produto.title}
                        fill
                        unoptimized
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, 600px"
                    />
                </div>
            )}

            <p>{produto.description}</p>

            <p>
                **Categoria:** {produto.category}
            </p>

            <p>
                **Preço:** {preco}
            </p>

            <p>
                **Classificação:** {produto.rating.rate}/5
                ({produto.rating.count} avaliações)
            </p>
        </div>
    );
}
