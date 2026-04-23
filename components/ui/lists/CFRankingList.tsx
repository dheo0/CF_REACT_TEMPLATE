export interface RankingItem {
  id: number;
  rank: number;
  name: string;
  price: number;
  image: string;
  trend?: "up" | "down" | "same" | "new";
  trendValue?: number;
}

interface CFRankingListProps {
  items: RankingItem[];
  onClickItem?: (item: RankingItem) => void;
}

function TrendBadge({ trend, value }: { trend?: RankingItem["trend"]; value?: number }) {
  if (!trend) return null;
  if (trend === "new") {
    return <span className="text-xs font-bold text-blue-500">NEW</span>;
  }
  if (trend === "same") {
    return <span className="text-xs text-gray-400">-</span>;
  }
  return (
    <span className={`text-xs font-medium flex items-center gap-0.5 ${trend === "up" ? "text-red-500" : "text-blue-500"}`}>
      {trend === "up" ? "▲" : "▼"}{value ?? ""}
    </span>
  );
}

export function CFRankingList({ items, onClickItem }: CFRankingListProps) {
  if (items.length === 0) {
    return <p className="text-center py-12 text-sm text-gray-400">데이터가 없습니다.</p>;
  }

  return (
    <ol className="flex flex-col divide-y divide-gray-100">
      {items.map((item) => (
        <li
          key={item.id}
          onClick={() => onClickItem?.(item)}
          className="flex items-center gap-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors px-2 rounded-lg"
        >
          {/* 순위 */}
          <span
            className={`w-7 text-center font-bold tabular-nums shrink-0 ${
              item.rank <= 3 ? "text-blue-600 text-lg" : "text-gray-400 text-sm"
            }`}
          >
            {item.rank}
          </span>

          {/* 이미지 */}
          <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-100 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          </div>

          {/* 정보 */}
          <div className="flex flex-col gap-0.5 flex-1 min-w-0">
            <p className="text-sm text-gray-800 font-medium truncate">{item.name}</p>
            <p className="text-sm font-bold text-gray-900">₩{item.price.toLocaleString()}</p>
          </div>

          {/* 트렌드 */}
          <div className="shrink-0 w-10 text-right">
            <TrendBadge trend={item.trend} value={item.trendValue} />
          </div>
        </li>
      ))}
    </ol>
  );
}
