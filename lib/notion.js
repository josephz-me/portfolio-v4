import { Client } from '@notionhq/client';

export async function queryNotionDatabase(databaseId) {
  const notion = new Client({ auth: process.env.NOTION_API_KEY });
  const database = await notion.databases.retrieve({ database_id: databaseId });
  const dataSources = database.data_sources;

  if (dataSources?.length !== 1) {
    throw new Error('Expected the Notion database to have exactly one data source');
  }

  return notion.dataSources.query({
    data_source_id: dataSources[0].id,
    result_type: 'page',
  });
}

export async function getJournalBlocks(ids) {
  const notion = new Client({ auth: process.env.NOTION_API_KEY });
  const results = [];
  // Limit concurrent Notion requests when rebuilding a long journal.
  for (let i = 0; i < ids.length; i += 3) {
    const batch = await Promise.all(
      ids.slice(i, i + 3).map(async id => {
        const blocks = await notion.blocks.children.list({ block_id: id });
        return { id, content: blocks.results };
      })
    );
    results.push(...batch);
  }
  return results;
}
