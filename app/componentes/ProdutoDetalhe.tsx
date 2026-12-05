
import Image from 'next/image';
import type { Product } from '@/models/interfaces';

interface ProdutoDetalheProps {
    produto: Product;
}

export default function ProdutoDetalhe({ produto }: ProdutoDetalheProps) {
    const imagem = produto.image
        ? produto.image.startsWith('http')
            ? produto.image
            : `https://deisishop.pw.deisi.ulusofona.pt/${produto.image.replace(/^\/+/, '')}`
        : null;

    const preco = new Intl.NumberFormat('pt-PT', {
        style: 'currency',
        currency: 'EUR',
    }).format(Number(produto.price));

    return (
        <article className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-4">
            <h1 className="text-2xl font-bold">
                {produto.title}
            </h1>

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
        </article>
    );
}
