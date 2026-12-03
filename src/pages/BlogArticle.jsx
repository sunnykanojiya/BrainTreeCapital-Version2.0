import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PortableTextBody from '../components/blog/PortableTextBody';
import SiteFooter from '../components/layout/SiteFooter';
import { getPublishedPost } from '../lib/sanity';
import { updatePageMetadata } from '../lib/pageMetadata';

function formatDate(value) {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(value));
}

function optimizeImage(image, width = 1440) {
  if (!image?.url) return '';
  const url = new URL(image.url);
  url.searchParams.set('w', String(width));
  url.searchParams.set('auto', 'format');
  url.searchParams.set('fit', 'max');
  return url.toString();
}

function BlogBackLink() {
  return (
    <Link
      to="/blog"
      className="inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold text-blue hover:text-[#1B44C8]"
    >
      <span aria-hidden="true">←</span> Back to all articles
    </Link>
  );
}

export default function BlogArticlePage() {
  const { slug } = useParams();
  const [loadResult, setLoadResult] = useState(null);
  const [retry, setRetry] = useState(0);
  const requestKey = `${slug}:${retry}`;

  useEffect(() => {
    let active = true;
    getPublishedPost(slug)
      .then((result) => {
        if (!active) return;
        setLoadResult({ requestKey, status: result ? 'success' : 'not-found', post: result });
      })
      .catch((error) => {
        console.error(`Unable to load BrainTree Capital article "${slug}" from Sanity.`, error);
        if (active) setLoadResult({ requestKey, status: 'error', post: null });
      });

    return () => {
      active = false;
    };
  }, [slug, retry, requestKey]);

  const currentResult = loadResult?.requestKey === requestKey ? loadResult : null;
  const status = currentResult?.status || 'loading';
  const post = currentResult?.post || null;

  useEffect(() => {
    if (!post) return;
    const title = post.seo?.title || `${post.title} | BrainTree Capital`;
    const description = post.seo?.description || post.excerpt;
    const image = post.seo?.image?.url || post.featuredImage?.url;
    updatePageMetadata({
      title,
      description,
      path: `/blog/${encodeURIComponent(post.slug)}`,
      image,
      type: 'article',
      noIndex: post.seo?.noIndex === true,
    });
  }, [post]);

  return (
    <>
      <main className="min-h-[65vh] bg-white text-navy">
        {status === 'loading' && (
          <section aria-live="polite" aria-busy="true" className="mx-auto min-h-[65vh] max-w-[900px] px-4 py-16 sm:px-6">
            <div className="h-5 w-36 animate-pulse rounded bg-[#E8EFF8]" />
            <div className="mt-8 h-12 max-w-[720px] animate-pulse rounded bg-[#EEF2F8]" />
            <div className="mt-3 h-12 max-w-[560px] animate-pulse rounded bg-[#EEF2F8]" />
            <div className="mt-8 aspect-[16/8] animate-pulse rounded-[20px] bg-[#E8EFF8]" />
          </section>
        )}

        {status === 'error' && (
          <section className="mx-auto flex min-h-[65vh] max-w-[760px] flex-col items-start justify-center px-4 py-16 sm:px-6">
            <p role="alert" className="text-[15px] leading-7 text-[#475775]">
              We couldn’t load this article. Check your connection and try again.
            </p>
            <button
              type="button"
              onClick={() => setRetry((value) => value + 1)}
              className="primary-button mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-blue px-5 text-[14px] font-semibold text-white"
            >
              Try again
            </button>
            <div className="mt-3"><BlogBackLink /></div>
          </section>
        )}

        {status === 'not-found' && (
          <section className="mx-auto flex min-h-[65vh] max-w-[760px] flex-col items-start justify-center px-4 py-16 sm:px-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#A87919]">Article not found</p>
            <h1 className="brand-serif mt-3 text-[32px] font-bold leading-tight text-navy sm:text-[42px]">
              This article isn’t available.
            </h1>
            <p className="mt-4 text-[15px] leading-7 text-[#475775]">
              It may have been unpublished, or the link may be incorrect.
            </p>
            <div className="mt-5"><BlogBackLink /></div>
          </section>
        )}

        {status === 'success' && post && (
          <article className="px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-12">
            <div className="mx-auto max-w-[960px]">
              <BlogBackLink />
              <header className="mt-7 w-full">
                {post.categories?.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {post.categories.map((category) => (
                      <span key={category._id} className="rounded-full bg-[#FFF4D6] px-3 py-1 text-[11px] font-semibold text-[#7A5410]">
                        {category.title}
                      </span>
                    ))}
                  </div>
                )}
                <h1 className="brand-serif text-[32px] font-bold leading-[1.22] text-navy sm:text-[42px] md:text-[50px]">
                  {post.title}
                </h1>
                <p className="mt-5 text-[16px] leading-7 text-[#475775] sm:text-[18px] sm:leading-8">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13px] text-[#64748B]">
                  {post.author && (
                    <span className="inline-flex items-center gap-3">
                      {post.author.image?.url && (
                        <img
                          src={optimizeImage(post.author.image, 96)}
                          alt=""
                          loading="lazy"
                          className="h-10 w-10 rounded-full object-cover"
                        />
                      )}
                      <span className="font-semibold text-navy">{post.author.name}</span>
                    </span>
                  )}
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </div>
              </header>

              {post.featuredImage?.url && (
                <figure className="mt-8 overflow-hidden rounded-[20px] bg-[#EEF4FA] sm:mt-10">
                  <img
                    src={optimizeImage(post.featuredImage)}
                    alt={post.featuredImage.alt || post.title}
                    fetchPriority="high"
                    className="max-h-[620px] w-full object-cover"
                  />
                </figure>
              )}

              <div className="mt-9 w-full sm:mt-12">
                <PortableTextBody value={post.body} />
              </div>
              <div className="mt-10 w-full border-t border-[#DCE5F1] pt-5">
                <BlogBackLink />
              </div>
            </div>
          </article>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
