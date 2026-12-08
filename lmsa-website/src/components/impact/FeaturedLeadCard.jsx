import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PillarBadge from './PillarBadge';
import { stockPhotos } from '@config/images';

export default function FeaturedLeadCard({ post }) {
  if (!post) return null;

  return (
    <Link
      to={`/news/${post.slug}`}
      className="group relative isolation-[bleed-inline] flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:border-lmsa-400 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-lmsa-600 focus-visible:ring-offset-2"
    >
      <div className="relative aspect-[3/1.5] w-full overflow-hidden">
        {post.featured_image_url ? (
          <img
            src={post.featured_image_url}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <img
            src={stockPhotos.news.src}
            alt={stockPhotos.news.alt}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <PillarBadge category={post.category} className="mb-2 bg-white/90 text-gray-900" />
          <h3 className="text-xl font-semibold leading-tight tracking-tight text-white md:text-2xl lg:text-3xl">
            {post.title}
          </h3>
          {post.excerpt && (
            <p className="mt-2 max-w-prose text-sm text-white/90">
              {post.excerpt}
            </p>
          )}
          <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-white/95 transition-colors hover:text-white">
            Read the full story
            <ArrowRight
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}