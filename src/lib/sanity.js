import { createClient } from '@sanity/client';

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || '8oee3sh0';
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || '2025-02-19';

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published',
});

const publishedPosts = `_type == "post" && defined(slug.current)`;

const postProjection = `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  featured,
  "featuredImage": featuredImage{
    ...,
    "url": asset->url
  },
  "author": author->{
    _id,
    name,
    "slug": slug.current,
    "image": image{
      ...,
      "url": asset->url
    }
  },
  "categories": categories[]->{_id, title},
  seo{
    title,
    description,
    noIndex,
    "image": image{
      ...,
      "url": asset->url
    }
  },
  body[]{
    ...,
    _type == "image" => {
      ...,
      "url": asset->url
    }
  }
}`;

export function getPublishedPosts() {
  return sanityClient.fetch(
    `*[${publishedPosts}] | order(publishedAt desc) ${postProjection}`,
  );
}

export function getPublishedPost(slug) {
  return sanityClient.fetch(
    `*[${publishedPosts} && slug.current == $slug][0] ${postProjection}`,
    { slug },
  );
}
