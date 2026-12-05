
import Image from 'next/image';
import { useId } from 'react';
import type { Product } from '@/models/interfaces';

interface ProdutoDetalheProps {
    produto: Product;
}

export default function ProdutoDetalhe({ produto }: ProdutoDetalheProps) {

    const id = useId().replace(/:/g, '');

    const imagem = produto.image
        ? produto.image.startsWith('http')
            ? produto.image
            : `https://deisishop.pw.deisi.ulusofona.pt/${produto.image.replace(/^\/+/, '')}`
        : null;

    const preco = new Intl.NumberFormat('pt-PT', {
        style: 'currency',
        currency: 'EUR',
    }).format(Number(produto.price));

    const classificacao = Math.max(0, Math.min(5, produto.rating.rate));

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

            <div>
                <h2 className="text-xl font-bold mb-1">
                    Categoria
                </h2>
                <p>{produto.category}</p>
            </div>

            <div>
                <h2 className="text-xl font-bold mb-1">
                    Preço
                </h2>
                <p>{preco}</p>
            </div>

            <div>
                <h2 className="text-xl font-bold mb-2">
                    Classificação
                </h2>

                <div className="flex items-center gap-2 flex-wrap">

                    <div className="flex items-center gap-1">

                        {[0, 1, 2, 3, 4].map((estrela) => {

                            const preenchimento = Math.max(
                                0,
                                Math.min(1, classificacao - estrela)
                            );

                            const clipId = `${id}-estrela-${estrela}`;

                            return (
                                <svg
                                    key={estrela}
                                    viewBox="0 0 100 100"
                                    className="w-7 h-7 shrink-0"
                                >
                                    <defs>
                                        <clipPath id={clipId}>
                                            <rect
                                                x="0"
                                                y="0"
                                                width={preenchimento * 100}
                                                height="100"
                                            />
                                        </clipPath>
                                    </defs>

                                    <path
                                        d="M50 5 L61 36 L94 36 L68 56 L78 90 L50 70 L22 90 L32 56 L6 36 L39 36 Z"
                                        fill="none"
                                        stroke="#D1D5DB"
                                        strokeWidth="5"
                                        strokeLinejoin="round"
                                    />

                                    <path
                                        d="M50 5 L61 36 L94 36 L68 56 L78 90 L50 70 L22 90 L32 56 L6 36 L39 36 Z"
                                        fill="#E5A000"
                                        clipPath={`url(#${clipId})`}
                                    />
                                </svg>
                            );
                        })}

                    </div>

                    <span className="font-semibold">
                        {classificacao.toFixed(1)}/5
                    </span>

                    <span className="text-gray-600">
                        ({produto.rating.count} avaliações)
                    </span>

                </div>
            </div>

        </article>
    );
}
