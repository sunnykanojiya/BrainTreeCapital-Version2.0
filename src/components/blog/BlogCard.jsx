import { Link } from 'react-router-dom';

function formatDate(value) {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value));
}

function imageUrl(image, width = 900) {
  if (!image?.url) return '';
  const url = new URL(image.url);
  url.searchParams.set('w', String(width));
  url.searchParams.set('auto', 'format');
  url.searchParams.set('fit', 'max');
  return url.toString();
}

export default function BlogCard({ post, featured = false }) {
  return (
    <article className={`group overflow-hidden rounded-[20px] border border-[#DCE5F1] bg-white shadow-[0_8px_24px_rgba(10,27,61,0.04)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(10,27,61,0.1)] ${featured ? 'lg:grid lg:grid-cols-[1.05fr_.95fr]' : 'flex h-full flex-col'}`}>
      <Link
        to={`/blog/${encodeURIComponent(post.slug)}`}
        aria-label={`Read ${post.title}`}
        className={`block overflow-hidden bg-[#EEF4FA] ${featured ? 'h-full' : ''}`}
      >
        {post.featuredImage?.url ? (
          <img
            src={imageUrl(post.featuredImage, featured ? 1200 : 900)}
            alt={post.featuredImage.alt || post.title}
            loading={featured ? 'eager' : 'lazy'}
            fetchPriority={featured ? 'high' : undefined}
            className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.025] ${featured ? 'aspect-[16/10] h-full lg:aspect-auto lg:min-h-[380px]' : 'aspect-[16/10]'}`}
          />
        ) : (
          <div className={`w-full bg-gradient-to-br from-[#FFF4D6] to-[#E8EFF8] ${featured ? 'aspect-[16/10] h-full lg:min-h-[380px]' : 'aspect-[16/10]'}`} />
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {post.categories?.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {post.categories.map((category) => (
              <span
                key={category._id}
                className="rounded-full bg-[#FFF4D6] px-3 py-1 text-[11px] font-semibold text-[#7A5410]"
              >
                {category.title}
              </span>
            ))}
          </div>
        )}
        <h2 className={`brand-serif font-bold leading-[1.35] text-navy ${featured ? 'text-[25px] sm:text-[32px]' : 'text-[20px] sm:text-[22px]'}`}>
          <Link
            to={`/blog/${encodeURIComponent(post.slug)}`}
            className="hover:text-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue"
          >
            {post.title}
          </Link>
        </h2>
        <p className={`mt-3 text-[14px] leading-6 text-[#475775] ${featured ? 'sm:text-[16px] sm:leading-7' : 'line-clamp-3'}`}>{post.excerpt}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5 text-[12px] text-[#64748B]">
          <span>{post.author?.name || 'BrainTree Capital'}</span>
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </div>
        <Link
          to={`/blog/${encodeURIComponent(post.slug)}`}
          className="mt-4 inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-blue hover:text-[#1B44C8]"
        >
          Read article <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
