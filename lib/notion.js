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
