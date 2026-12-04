
import { Product } from '@/models/interfaces';

interface ProdutoCardProps {
    produto: Product;
}

export default function ProdutoCard({ produto }: ProdutoCardProps) {
    return (
        <div>
            <h2>{produto.title}</h2>
        </div>
    );
}
