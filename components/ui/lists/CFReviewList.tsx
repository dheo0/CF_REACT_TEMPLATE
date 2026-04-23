export interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  content: string;
  productName?: string;
  images?: string[];
  verified?: boolean;
}

interface CFReviewListProps {
  reviews: Review[];
  showProductName?: boolean;
}

function StarRating({ rating, large }: { rating: number; large?: boolean }) {
  const size = large ? "text-base" : "text-sm";
  return (
    <span className={`${size} text-yellow-400`}>
      {"★".repeat(Math.round(rating))}
      <span className="text-gray-200">{"★".repeat(5 - Math.round(rating))}</span>
    </span>
  );
}

function RatingSummary({ reviews }: { reviews: Review[] }) {
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const counts = [5, 4, 3, 2, 1].map((s) => ({
    star: s,
    count: reviews.filter((r) => Math.round(r.rating) === s).length,
  }));

  return (
    <div className="flex gap-8 p-5 bg-gray-50 rounded-xl mb-4">
      <div className="flex flex-col items-center justify-center gap-1 shrink-0">
        <span className="text-4xl font-bold text-gray-900">{avg.toFixed(1)}</span>
        <StarRating rating={avg} large />
        <span className="text-xs text-gray-400">{reviews.length}개 리뷰</span>
      </div>
      <div className="flex flex-col gap-1 flex-1 justify-center">
        {counts.map(({ star, count }) => (
          <div key={star} className="flex items-center gap-2">
            <span className="text-xs text-gray-500 w-4">{star}</span>
            <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-yellow-400 rounded-full"
                style={{ width: `${reviews.length ? (count / reviews.length) * 100 : 0}%` }}
              />
            </div>
            <span className="text-xs text-gray-400 w-4 text-right">{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CFReviewList({ reviews, showProductName = false }: CFReviewListProps) {
  if (reviews.length === 0) {
    return <p className="text-center py-12 text-sm text-gray-400">등록된 리뷰가 없습니다.</p>;
  }

  return (
    <div>
      <RatingSummary reviews={reviews} />
      <ul className="flex flex-col divide-y divide-gray-100">
        {reviews.map((review) => (
          <li key={review.id} className="py-5">
            <div className="flex items-start justify-between mb-2">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-800">{review.author}</span>
                  {review.verified && (
                    <span className="text-xs bg-green-100 text-green-600 px-1.5 py-0.5 rounded font-medium">
                      구매인증
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <StarRating rating={review.rating} />
                  <span className="text-xs text-gray-400">{review.date}</span>
                </div>
              </div>
            </div>

            {showProductName && review.productName && (
              <p className="text-xs text-gray-400 mb-2">구매 상품: {review.productName}</p>
            )}

            <p className="text-sm text-gray-700 leading-relaxed">{review.content}</p>

            {review.images && review.images.length > 0 && (
              <div className="flex gap-2 mt-3">
                {review.images.map((src, i) => (
                  <div key={i} className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`리뷰 이미지 ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
