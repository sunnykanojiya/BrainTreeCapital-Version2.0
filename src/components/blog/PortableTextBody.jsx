import { PortableText } from '@portabletext/react';

function optimizedImageUrl(image, width = 1200) {
  if (!image?.url) return '';
  const url = new URL(image.url);
  url.searchParams.set('w', String(width));
  url.searchParams.set('auto', 'format');
  url.searchParams.set('fit', 'max');
  return url.toString();
}

function isSafeHref(href) {
  if (!href) return false;
  if (href.startsWith('/') || href.startsWith('#')) return true;
  try {
    return ['http:', 'https:', 'mailto:', 'tel:'].includes(
      new URL(href, window.location.origin).protocol,
    );
  } catch {
    return false;
  }
}

const components = {
  block: {
    h1: ({ children }) => <h2 className="brand-serif mb-4 mt-10 text-3xl font-bold text-navy">{children}</h2>,
    h2: ({ children }) => <h2 className="brand-serif mb-4 mt-10 text-2xl font-bold text-navy">{children}</h2>,
    h3: ({ children }) => <h3 className="brand-serif mb-3 mt-8 text-xl font-bold text-navy">{children}</h3>,
    h4: ({ children }) => <h4 className="mb-3 mt-7 text-lg font-bold text-navy">{children}</h4>,
    normal: ({ children }) => <p className="mb-5 text-[16px] leading-[1.85] text-[#3F4E68]">{children}</p>,
    blockquote: ({ children }) => (
      <blockquote className="my-7 border-l-4 border-[#D9AD4B] pl-5 text-[18px] italic leading-8 text-navy">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mb-6 list-disc space-y-2 pl-6 text-[16px] leading-7 text-[#3F4E68]">{children}</ul>,
    number: ({ children }) => <ol className="mb-6 list-decimal space-y-2 pl-6 text-[16px] leading-7 text-[#3F4E68]">{children}</ol>,
  },
  marks: {
    link: ({ children, value }) => {
      if (!isSafeHref(value?.href)) return <>{children}</>;
      const newTab = value?.blank === true;
      return (
        <a
          href={value.href}
          target={newTab ? '_blank' : undefined}
          rel={newTab ? 'noopener noreferrer' : undefined}
          className="font-medium text-blue underline decoration-blue/40 underline-offset-2 hover:decoration-blue"
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.url) return null;
      return (
        <figure className="my-8">
          <img
            src={optimizedImageUrl(value, 1200)}
            alt={value.alt || ''}
            loading="lazy"
            className="mx-auto max-h-[680px] w-full rounded-[16px] object-contain"
          />
          {value.caption && (
            <figcaption className="mt-2 text-center text-[13px] leading-5 text-[#64748B]">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export default function PortableTextBody({ value }) {
  if (!Array.isArray(value) || value.length === 0) return null;
  return <PortableText value={value} components={components} />;
}
