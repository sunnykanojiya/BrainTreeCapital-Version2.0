import { useEffect, useState } from 'react';
import BlogCard from '../components/blog/BlogCard';
import SiteFooter from '../components/layout/SiteFooter';
import { getPublishedPosts } from '../lib/sanity';

const ARTICLES_PER_BATCH = 6;

export default function BlogPage() {
  const [loadResult, setLoadResult] = useState(null);
  const [retry, setRetry] = useState(0);
  const [visibleArticleCount, setVisibleArticleCount] = useState(ARTICLES_PER_BATCH);

  useEffect(() => {
    let active = true;
    getPublishedPosts()
      .then((result) => {
        if (!active) return;
        setLoadResult({ retry, status: 'success', posts: result });
      })
      .catch((error) => {
        console.error('Unable to load BrainTree Capital blog posts from Sanity.', error);
        if (active) setLoadResult({ retry, status: 'error', posts: [] });
      });

    return () => {
      active = false;
    };
  }, [retry]);

  const currentResult = loadResult?.retry === retry ? loadResult : null;
  const status = currentResult?.status || 'loading';
  const posts = currentResult?.posts || [];
  const featuredPost = posts.find((post) => post.featured) || posts[0];
  const otherPosts = featuredPost
    ? posts.filter((post) => post._id !== featuredPost._id)
    : [];
  const visibleOtherPosts = otherPosts.slice(0, visibleArticleCount);
  const hasMoreArticles = visibleOtherPosts.length < otherPosts.length;

  return (
    <>
      <main className="min-h-[65vh] bg-[#F7FAFD] text-navy">
        <section className="bg-white px-4 pb-10 pt-12 sm:px-6 sm:pb-14 sm:pt-16 lg:pt-20">
          <div className="mx-auto max-w-[1188px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#A87919]">BrainTree Insights</p>
            <h1 className="brand-serif mt-3 max-w-[760px] text-[34px] font-bold leading-[1.2] text-navy sm:text-[46px] md:text-[54px]">
              Ideas for investing in a global future.
            </h1>
            <p className="mt-4 max-w-[690px] text-[15px] leading-7 text-[#475775] sm:text-[17px]">
              Explore perspectives on global markets, portfolio thinking, and building a more
              diversified financial future.
            </p>
          </div>
        </section>

        <section className="px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
          <div className="mx-auto max-w-[1188px]">
            {status === 'loading' && (
              <div aria-live="polite" aria-busy="true" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {[0, 1, 2].map((item) => (
                  <div key={item} className="overflow-hidden rounded-[20px] border border-[#DCE5F1] bg-white">
                    <div className="aspect-[16/10] animate-pulse bg-[#E8EFF8]" />
                    <div className="space-y-3 p-6">
                      <div className="h-5 w-3/4 animate-pulse rounded bg-[#E8EFF8]" />
                      <div className="h-4 w-full animate-pulse rounded bg-[#EEF2F8]" />
                      <div className="h-4 w-2/3 animate-pulse rounded bg-[#EEF2F8]" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {status === 'error' && (
              <div role="alert" className="rounded-[20px] border border-[#E8C6C6] bg-white px-6 py-10 text-center">
                <h2 className="brand-serif text-2xl font-bold text-navy">We couldn’t load the articles</h2>
                <p className="mx-auto mt-3 max-w-[520px] text-[14px] leading-6 text-[#475775]">
                  Check your connection and try again. If this keeps happening, the Sanity project’s
                  local CORS settings may need the website origin.
                </p>
                <button
                  type="button"
                  onClick={() => setRetry((value) => value + 1)}
                  className="primary-button mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-blue px-5 text-[14px] font-semibold text-white"
                >
                  Try again
                </button>
              </div>
            )}

            {status === 'success' && posts.length === 0 && (
              <div className="rounded-[20px] border border-[#DCE5F1] bg-white px-6 py-12 text-center">
                <h2 className="brand-serif text-2xl font-bold text-navy">Fresh perspectives are on the way</h2>
                <p className="mt-3 text-[14px] leading-6 text-[#475775]">
                  Published BrainTree Capital articles will appear here.
                </p>
              </div>
            )}

            {status === 'success' && featuredPost && (
              <>
                <div className="mb-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#A87919]">Featured story</p>
                    <h2 className="brand-serif mt-2 text-[25px] font-bold text-navy sm:text-[30px]">A perspective worth your time</h2>
                  </div>
                </div>
                <BlogCard post={featuredPost} featured />
                {otherPosts.length > 0 && (
                  <div className="mt-12">
                    <h2 className="brand-serif mb-6 text-[25px] font-bold text-navy sm:text-[30px]">Latest articles</h2>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {visibleOtherPosts.map((post) => <BlogCard key={post._id} post={post} />)}
                    </div>
                    {hasMoreArticles && (
                      <div className="mt-8 flex justify-center">
                        <button
                          type="button"
                          onClick={() => setVisibleArticleCount((count) => count + ARTICLES_PER_BATCH)}
                          className="primary-button inline-flex min-h-11 items-center justify-center rounded-xl bg-blue px-5 text-[14px] font-semibold text-white"
                        >
                          See More Articles
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
