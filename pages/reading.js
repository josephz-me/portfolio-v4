import { useState } from 'react';
import TextLink from '../components/TextLink';
import GridContainer from '../components/GridContainer';
import BookCover from '../components/BookCover';
import { queryNotionDatabase } from '../lib/notion';
import { useRandomStagger } from '../lib/useRandomStagger';
import { cn } from '../lib/utils';

export async function getStaticProps() {
  const response = await queryNotionDatabase(process.env.NOTION_READING_ID);
  const books = response.results
    .map(({ id, properties }) => ({
      id,
      title: properties.title.title[0]?.plain_text || '',
      author: properties.author.rich_text[0]?.plain_text || '',
      image: properties.image?.url || null,
      url: properties.url?.url || null,
    }))
    .sort((a, b) => a.title.localeCompare(b.title));

  return { props: { books }, revalidate: 300 };
}

export default function ReadingList({ books }) {
  const [active, setActive] = useState(null);
  const queueReveal = useRandomStagger();

  function bookLink(book) {
    return {
      href: book.url || undefined,
      target: '_blank',
      rel: 'noreferrer',
      onPointerEnter: event => {
        if (event.pointerType === 'mouse') setActive(book.id);
      },
      onPointerLeave: () => setActive(null),
      onFocus: () => setActive(book.id),
      onBlur: () => setActive(null),
    };
  }

  return (
    <main className="pt-8">
      <GridContainer>
        <div className="col-span-full md:col-end-5">
          <div className="md:sticky md:top-20 md:max-h-[calc(100dvh-6rem)] md:overflow-y-auto">
            <p className="mb-6 text-white body">
              Reading sharpens my craft and broadens my understanding of the world. Many of my best
              ideas come from applying tangential topics, such as linguistics or architecture, to
              software design. I use Notion to track my reading and their{' '}
              <TextLink link="https://developers.notion.com/">API</TextLink> to render them.
            </p>
            <div className="grid grid-cols-1 mb-4 md:mb-0">
              {books.map(book => (
                <a
                  key={book.id}
                  {...bookLink(book)}
                  className={cn(
                    'book-link caption flex gap-2 items-start text-zinc-500 hover:text-yellow-300',
                    active === book.id && 'text-yellow-300'
                  )}
                >
                  <span className="book-title min-w-0 flex-1">
                    <span>{book.title}</span>
                  </span>
                  {active === book.id && (
                    <span className="hidden md:inline" aria-hidden="true">
                      [VIEW]
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="col-span-full md:col-start-5 self-start grid grid-cols-4 md:grid-cols-6 grid-gap">
          {books.map(book => (
            <a
              key={book.id}
              {...bookLink(book)}
              className={cn(
                'relative aspect-[2/3] overflow-hidden rounded-sm shadow-md text-white',
                active && active !== book.id && 'opacity-60'
              )}
            >
              {book.image ? (
                <BookCover
                  queueReveal={queueReveal}
                  src={book.image}
                  alt={[book.title, book.author].filter(Boolean).join(' — ')}
                  sizes="(min-width: 1800px) 187px, (min-width: 768px) 11vw, 25vw"
                />
              ) : (
                <span className="caption">{book.title}</span>
              )}
            </a>
          ))}
        </div>
      </GridContainer>
    </main>
  );
}
