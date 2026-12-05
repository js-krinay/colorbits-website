import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '@/config/site';

export async function GET(context) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  return rss({
    title: `${site.name}: Guides & ideas`,
    description: 'Practical guides on decoration methods, artwork and garments for branded apparel.',
    site: context.site,
    trailingSlash: false,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}`,
      categories: post.data.tags,
    })),
    customData: '<language>en-au</language>',
  });
}
