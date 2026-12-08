import { ArrowRight, Loader, Newspaper, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState, useCallback, Fragment } from 'react';
import { newsService } from '@services/news.service';
import FeaturedLeadCard from './FeaturedLeadCard';
import PillarCard from './PillarCard';
import PillarBadge, { PILLAR_VALUES } from './PillarBadge';

export default function ImpactFeed() {
  const [posts, setPosts] = useState({
    featured: null,
    pillars: { advocacy: null, academics: null, community: null, achievements: null },
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchPillarPost = useCallback(async (categories) => {
    // Try each category in order until we get a post
    for (const cat of categories) {
      try {
        const { posts: data } = await newsService.getAll({ category: cat, limit: 1 });
        if (data && data.length > 0) return data[0];
      } catch {
        continue;
      }
    }
    return null;
  }, []);

  const loadAllPosts = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      // Fetch featured post (latest overall, or we could use is_featured=true later)
      // Note: the API uses 'limit' not 'sort'; we'll take the first result
      const { posts: featuredData } = await newsService.getAll({ limit: 1 });

      // Fetch one post from each pillar
      const [advocacyPost, academicsPost, communityPost, achievementsPost] = await Promise.all([
        fetchPillarPost(PILLAR_VALUES.advocacy),
        fetchPillarPost(PILLAR_VALUES.academics),
        fetchPillarPost(PILLAR_VALUES.community),
        fetchPillarPost(PILLAR_VALUES.achievements),
      ]);

      setPosts({
        featured: featuredData[0] || null,
        pillars: {
          advocacy: advocacyPost,
          academics: academicsPost,
          community: communityPost,
          achievements: achievementsPost,
        },
      });
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [fetchPillarPost]);

  useEffect(() => {
    loadAllPosts();
  }, [loadAllPosts]);

  const handleRetry = () => loadAllPosts();

  return (
    <section className="home-stories section-shell" aria-labelledby="stories-title">
      <div className="home-section-heading">
        <div>
          <h2 id="stories-title">Impact in action</h2>
        </div>
        <Link to="/news" className="text-link">
          View all stories
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        {loading ? (
          <div className="border border-gray-200 bg-white p-8 text-center lg:col-span-4">
            <Loader size={26} className="mx-auto mb-3 animate-spin text-lmsa-700" aria-hidden="true" />
            <p className="text-sm font-medium text-gray-600">Loading the latest stories…</p>
          </div>
        ) : error ? (
          <div className="border border-gray-200 bg-white p-8 text-center lg:col-span-4">
            <Newspaper size={32} className="mx-auto mb-3 text-gray-300" aria-hidden="true" />
            <h3 className="text-lg font-semibold text-lmsa-900">{`Couldn't load the stories`}</h3>
            <p className="mt-1 text-gray-600">Something went wrong. Please try again in a moment.</p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 inline-flex items-center gap-2 border border-lmsa-200 bg-lmsa-50 px-4 py-2 text-sm font-semibold text-lmsa-700 transition-colors hover:bg-lmsa-100 hover:text-lmsa-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-lmsa-600 focus-visible:ring-offset-2"
            >
              <RefreshCw size={14} aria-hidden="true" />
              Try again
            </button>
          </div>
        ) : (!posts.featured && !posts.pillars.advocacy && !posts.pillars.academics && !posts.pillars.community) ? (
          <div className="border border-gray-200 bg-white p-8 text-center lg:col-span-4">
            <Newspaper size={32} className="mx-auto mb-3 text-gray-300" aria-hidden="true" />
            <h3 className="text-lg font-semibold text-lmsa-900">Stories will appear here soon</h3>
            <p className="mt-1 text-gray-600">The first stories from the community are on their way. Check back soon.</p>
          </div>
        ) : (
          <Fragment>
            {/**
             * Layout: Featured lead occupies the first 2 columns.
             * Row 1: Featured (2 cols) | Advocacy (1 col) | Academics (1 col)
             * Row 2: Community (1 col) | Achievements spans full width (4 cols)
             * This matches AMA's "Featured Lead + Category Columns" pattern.
             */}
            {posts.featured && (
              <article className="lg:col-span-2">
                <FeaturedLeadCard post={posts.featured} />
              </article>
            )}

            {posts.pillars.advocacy && (
              <article className="lg:col-span-1">
                <PillarCard post={posts.pillars.advocacy} />
              </article>
            )}

            {posts.pillars.academics && (
              <article className="lg:col-span-1">
                <PillarCard post={posts.pillars.academics} />
              </article>
            )}

            {posts.pillars.community && (
              <article className="lg:col-span-1">
                <PillarCard post={posts.pillars.community} />
              </article>
            )}

            {/* Achievements row - spans full width below the columns */}
            {posts.pillars.achievements && (
              <article className="lg:col-span-4">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-600 uppercase tracking-wider">
                  <PillarBadge category={posts.pillars.achievements.category} />
                </h3>
                <PillarCard post={posts.pillars.achievements} />
              </article>
            )}
          </Fragment>
        )}
      </div>
    </section>
  );
}