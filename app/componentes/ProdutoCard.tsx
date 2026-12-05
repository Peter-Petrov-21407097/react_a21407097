
import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/models/interfaces';

interface ProdutoCardProps {
    produto: Product;
}

export default function ProdutoCard({ produto }: ProdutoCardProps) {

    const imagem = produto.image
        ? produto.image.startsWith('http')
            ? produto.image
            : `https://deisishop.pw.deisi.ulusofona.pt/${produto.image.replace(/^\/+/, '')}`
        : null;

    return (
        <div className="bg-white rounded-xl shadow-md p-4">

            {imagem && (
                <Link
                    href={`/produtos/${produto.id}`}
                    className="block"
                >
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

        </div>
    );
}
