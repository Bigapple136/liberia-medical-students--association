import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PillarBadge from './PillarBadge';
import { stockPhotos } from '@config/images';

export default function PillarCard({ post }) {
  if (!post) return null;

  return (
    <Link
      to={`/news/${post.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:border-lmsa-400 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-lmsa-600 focus-visible:ring-offset-2"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-lmsa-50">
        {post.featured_image_url ? (
          <img
            src={post.featured_image_url}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <img
              src={stockPhotos.news.src}
              alt={stockPhotos.news.alt}
              className="h-full w-full object-cover opacity-30"
            />
          </div>
        )}
      </div>
      <div className="flex flex-col p-4">
        <PillarBadge category={post.category} className="mb-2 self-start" />
        <h3 className="line-clamp-2 text-sm font-semibold leading-tight tracking-tight text-lmsa-900">
          {post.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs text-gray-600">
          {post.excerpt || ''}
        </p>
        <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-lmsa-700 transition-colors hover:text-lmsa-900">
          Read
          <ArrowRight size={12} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}