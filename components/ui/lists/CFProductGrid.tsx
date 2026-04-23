import { CFBadge } from "@/components/ui/CFBadge";

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  rating?: number;
  reviewCount?: number;
}

interface CFProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
  onClickProduct?: (product: Product) => void;
}

function getColClass(columns: 2 | 3 | 4) {
  if (columns === 2) return "grid-cols-2";
  if (columns === 4) return "grid-cols-4";
  return "grid-cols-3";
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-yellow-400 text-xs">
      {"★".repeat(Math.round(rating))}{"☆".repeat(5 - Math.round(rating))}
    </span>
  );
}

export function CFProductGrid({ products, columns = 3, onClickProduct }: CFProductGridProps) {
  if (products.length === 0) {
    return <p className="text-center py-12 text-sm text-gray-400">상품이 없습니다.</p>;
  }

  return (
    <div className={`grid ${getColClass(columns)} gap-4`}>
      {products.map((product) => {
        const discountRate = product.originalPrice
          ? Math.round((1 - product.price / product.originalPrice) * 100)
          : null;

        return (
          <div
            key={product.id}
            onClick={() => onClickProduct?.(product)}
            className="group flex flex-col cursor-pointer"
          >
            {/* 이미지 */}
            <div className="relative overflow-hidden rounded-xl bg-gray-100 aspect-square mb-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {product.badge && (
                <div className="absolute top-2 left-2">
                  <CFBadge variant="danger">{product.badge}</CFBadge>
                </div>
              )}
            </div>

            {/* 정보 */}
            <div className="flex flex-col gap-1 px-0.5">
              <p className="text-sm text-gray-800 font-medium line-clamp-2 group-hover:text-blue-600 transition-colors">
                {product.name}
              </p>
              <div className="flex items-baseline gap-1.5">
                {discountRate && (
                  <span className="text-red-500 text-sm font-bold">{discountRate}%</span>
                )}
                <span className="text-gray-900 font-bold">
                  ₩{product.price.toLocaleString()}
                </span>
              </div>
              {product.originalPrice && (
                <span className="text-xs text-gray-400 line-through">
                  ₩{product.originalPrice.toLocaleString()}
                </span>
              )}
              {product.rating !== undefined && (
                <div className="flex items-center gap-1">
                  <StarRating rating={product.rating} />
                  {product.reviewCount !== undefined && (
                    <span className="text-xs text-gray-400">({product.reviewCount})</span>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
