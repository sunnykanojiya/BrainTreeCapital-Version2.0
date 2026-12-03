const siteUrl = 'https://www.braintreecap.com';
const defaultSocialImage = `${siteUrl}/braintree-capital-logo.png`;

export function updatePageMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
  noIndex = false,
}) {
  document.title = title;

  const canonicalUrl = new URL(path, siteUrl).toString();
  const values = [
    ['meta[name="description"]', 'content', description],
    ['link[rel="canonical"]', 'href', canonicalUrl],
    ['meta[property="og:type"]', 'content', type],
    ['meta[property="og:title"]', 'content', title],
    ['meta[property="og:description"]', 'content', description],
    ['meta[property="og:url"]', 'content', canonicalUrl],
    ['meta[name="twitter:title"]', 'content', title],
    ['meta[name="twitter:description"]', 'content', description],
    ['meta[property="og:image"]', 'content', image || defaultSocialImage],
    ['meta[name="twitter:image"]', 'content', image || defaultSocialImage],
  ];

  values.forEach(([selector, attribute, value]) => {
    document.querySelector(selector)?.setAttribute(attribute, value);
  });

  const robots = document.querySelector('meta[name="robots"]');
  if (noIndex) {
    if (robots) robots.setAttribute('content', 'noindex, nofollow');
    else {
      const meta = document.createElement('meta');
      meta.name = 'robots';
      meta.content = 'noindex, nofollow';
      document.head.append(meta);
    }
  } else {
    robots?.remove();
  }
}
