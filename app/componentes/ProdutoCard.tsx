import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/models/interfaces';

interface ProdutoCardProps {
    produto: Product;
    onAdicionar: (id: number) => void;
}

export default function ProdutoCard({
    produto,
    onAdicionar
}: ProdutoCardProps) {

    const imagem = produto.image
        ? produto.image.startsWith('http')
            ? produto.image
            : `https://deisishop.pw.deisi.ulusofona.pt/${produto.image.replace(/^\/+/, '')}`
        : null;

    return (
        <div className="bg-white rounded-xl shadow-md p-4">

            {imagem && (
                <Link href={`/produtos/${produto.id}`}>
                    <div className="relative w-full h-48 mb-3">
                        <Image
                            src={imagem}
                            alt={produto.title}
                            fill
                            unoptimized
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, 300px"
                        />
                    </div>
                </Link>
            )}

            <h2 className="font-bold text-lg">
                {produto.title}
            </h2>

            <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                {produto.description}
            </p>

            <button
                type="button"
                onClick={() => onAdicionar(produto.id)}
                className="block mx-auto mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
                Adicionar ao cesto
            </button>

        </div>
    );
}
