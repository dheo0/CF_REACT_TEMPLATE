import { CFBadge } from "@/components/ui/CFBadge";

export interface Article {
  id: number;
  title: string;
  excerpt?: string;
  image?: string;
  category?: string;
  author?: string;
  date: string;
  readTime?: number;
}

interface CFArticleListProps {
  articles: Article[];
  view?: "list" | "grid";
  columns?: 2 | 3;
  onClickArticle?: (article: Article) => void;
}

function getColClass(columns: 2 | 3) {
  if (columns === 3) return "grid-cols-3";
  return "grid-cols-2";
}

function ArticleCard({ article, onClick }: { article: Article; onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className="group flex flex-col gap-3 cursor-pointer"
    >
      {article.image && (
        <div className="overflow-hidden rounded-xl bg-gray-100 aspect-video">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        {article.category && (
          <CFBadge variant="info">{article.category}</CFBadge>
        )}
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {article.title}
        </h3>
        {article.excerpt && (
          <p className="text-xs text-gray-500 line-clamp-2">{article.excerpt}</p>
        )}
        <div className="flex items-center gap-2 text-xs text-gray-400">
          {article.author && <span>{article.author}</span>}
          {article.author && <span>·</span>}
          <span>{article.date}</span>
          {article.readTime && (
            <>
              <span>·</span>
              <span>읽는 시간 {article.readTime}분</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ArticleRow({ article, onClick }: { article: Article; onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className="group flex gap-4 py-4 cursor-pointer border-b border-gray-100 last:border-0"
    >
      {article.image && (
        <div className="w-24 h-24 shrink-0 overflow-hidden rounded-lg bg-gray-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <div className="flex flex-col gap-1.5 flex-1 min-w-0">
        {article.category && (
          <CFBadge variant="info">{article.category}</CFBadge>
        )}
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
          {article.title}
        </h3>
        {article.excerpt && (
          <p className="text-xs text-gray-500 line-clamp-2">{article.excerpt}</p>
        )}
        <div className="flex items-center gap-2 text-xs text-gray-400">
          {article.author && <span>{article.author}</span>}
          {article.author && <span>·</span>}
          <span>{article.date}</span>
          {article.readTime && (
            <>
              <span>·</span>
              <span>{article.readTime}분</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function CFArticleList({
  articles,
  view = "list",
  columns = 2,
  onClickArticle,
}: CFArticleListProps) {
  if (articles.length === 0) {
    return <p className="text-center py-12 text-sm text-gray-400">기사가 없습니다.</p>;
  }

  if (view === "grid") {
    return (
      <div className={`grid ${getColClass(columns)} gap-6`}>
        {articles.map((article) => (
          <ArticleCard
            key={article.id}
            article={article}
            onClick={() => onClickArticle?.(article)}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {articles.map((article) => (
        <ArticleRow
          key={article.id}
          article={article}
          onClick={() => onClickArticle?.(article)}
        />
      ))}
    </div>
  );
}
