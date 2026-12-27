import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../../data/site';

export async function GET(context: APIContext) {
  const posts = (await getCollection('insights', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf()
  );

  return rss({
    title: `${SITE.name} Insights`,
    description: 'Practical engineering playbooks on cloud, data & AI, cybersecurity, DevOps and Salesforce.',
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.publishedAt,
      description: post.data.description,
      link: `/insights/${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
  });
}
