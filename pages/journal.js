import { memo, useEffect, useRef, useState } from 'react';
import GridContainer from '../components/GridContainer';
import FadingImage from '../components/FadingImage';
import { cn } from '../lib/utils';
import { DateTime } from 'luxon';
import { getJournalBlocks, queryNotionDatabase } from '../lib/notion';

/*
function LocationMap({ className, isActive, coordinates, googleMapsUrl }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Parse Google Maps URL to extract coordinates
  const parseGoogleMapsUrl = url => {
    if (!url) return null;

    // Match various Google Maps URL formats
    const patterns = [
      /q=(-?\d+\.?\d*),(-?\d+\.?\d*)/, // ?q=lat,lng
      /@(-?\d+\.?\d*),(-?\d+\.?\d*)/, // @lat,lng
      /ll=(-?\d+\.?\d*),(-?\d+\.?\d*)/, // ll=lat,lng
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) {
        const lat = parseFloat(match[1]);
        const lng = parseFloat(match[2]);
        return [lng, lat]; // Return as [longitude, latitude] for Mapbox
      }
    }
    return null;
  };

  // Determine final coordinates to use
  const getCoordinates = () => {
    if (coordinates) return coordinates;
    if (googleMapsUrl) return parseGoogleMapsUrl(googleMapsUrl);
    return [-122.0322, 37.323]; // Default to Cupertino
  };

  useEffect(() => {
    // Load Mapbox GL JS
    const loadMapbox = async () => {
      if (typeof window === 'undefined') return;

      // Check if Mapbox is already loaded
      if (window.mapboxgl) {
        initializeMap();
        return;
      }

      // Load CSS
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.css';
      document.head.appendChild(link);

      // Load JS
      const script = document.createElement('script');
      script.src = 'https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.js';
      script.onload = () => {
        setMapLoaded(true);
        initializeMap();
      };
      document.head.appendChild(script);
    };

    const initializeMap = () => {
      if (!mapRef.current || mapInstanceRef.current) return;

      window.mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_API_KEY;

      const mapCoordinates = getCoordinates();

      const map = new window.mapboxgl.Map({
        container: mapRef.current,
        style: 'mapbox://styles/mapbox/dark-v11', // Dark theme
        center: mapCoordinates,
        zoom: 8,
        interactive: false, // Disable all interactions
        trackResize: true, // Enable resizing when browser resizes
        collectResourceTiming: false,
        attributionControl: false, // Hide Mapbox logo and attribution
      });

      // Add error handling
      map.on('error', e => {
        console.error('Mapbox error:', e);
      });

      map.on('load', () => {
        console.log('Map loaded successfully');
      });

      mapInstanceRef.current = map;
    };

    loadMapbox();

    // Cleanup
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update map center when googleMapsUrl changes
  useEffect(() => {
    if (mapInstanceRef.current) {
      const newCoordinates = getCoordinates();
      mapInstanceRef.current.setCenter(newCoordinates);
      console.log('Map center updated to:', newCoordinates);
    }
  }, [googleMapsUrl, coordinates]);

  return (
    <div className={cn('w-full overflow-hidden transition-opacity duration-300', className)}>
      <div ref={mapRef} className="bg-gray-100 aspect-square w-full h-auto" />
      <style jsx>{`
        :global(.mapboxgl-ctrl-logo) {
          display: none !important;
        }
      `}</style>
    </div>
  );
}
*/

function formatDate(date) {
  const start = DateTime.fromISO(date.start, { setZone: true, locale: 'en-US' });
  const end = date.end && DateTime.fromISO(date.end, { setZone: true, locale: 'en-US' });
  let label = start.toFormat('MMM d, yyyy');
  if (end && !start.hasSame(end, 'day')) {
    label = `${start.toFormat('MMM d')} – ${end.toFormat('MMM d, yyyy')}`;
  }
  if (date.start.includes('T')) {
    label += ' • ' + start.toFormat('h:mm a');
    if (end) label += ' – ' + end.toFormat('h:mm a');
  }
  return { year: start.year, monthDay: start.toFormat('MM.dd'), label };
}

function mediaSource(block) {
  const media = block[block.type];
  return media.file?.url || media.external?.url;
}

export async function getStaticProps() {
  const { results } = await queryNotionDatabase(process.env.NOTION_TASKS_ID);
  const pages = results
    .filter(page => page.properties.Date.date?.start && page.properties.Name.title.length)
    .sort(
      (a, b) => Date.parse(b.properties.Date.date.start) - Date.parse(a.properties.Date.date.start)
    );
  const blocks = await getJournalBlocks(pages.map(page => page.id));
  const sources = {};
  let expiresAt = null;

  const entries = pages.flatMap(({ id, properties }, index) => {
    if (!blocks[index]) return [];
    const paragraphs = [];
    const media = [];
    for (const block of blocks[index].content) {
      if (block.type === 'paragraph' && block.paragraph.rich_text.length) {
        paragraphs.push(
          block.paragraph.rich_text.map(({ plain_text, annotations }) => ({
            text: plain_text,
            bold: annotations.bold,
            italic: annotations.italic,
          }))
        );
      }
      if (!['image', 'video'].includes(block.type) || !mediaSource(block)) continue;
      const item = block[block.type];
      media.push({ id: block.id, type: block.type, alt: item.caption[0]?.plain_text || '' });
      sources[block.id] = mediaSource(block);
      if (item.file?.expiry_time) {
        const expiry = Date.parse(item.file.expiry_time);
        expiresAt = expiresAt === null ? expiry : Math.min(expiresAt, expiry);
      }
    }
    return {
      id,
      title: properties.Name.title[0].plain_text,
      ...formatDate(properties.Date.date),
      paragraphs,
      media,
    };
  });

  return {
    props: {
      entries,
      sources,
      expiresAt,
      meta: {
        title: 'Joseph Zhang – Journal',
        description: 'A visual collection of special moments and experiences',
        image: '/metadata/journal.jpg',
      },
    },
    revalidate: entries.length < pages.length ? 60 : 300,
  };
}

function useMediaSources(entries, sources, expiresAt) {
  const [urls, setUrls] = useState(() => (!expiresAt || Date.now() < expiresAt ? sources : null));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!expiresAt) return;
    const controller = new AbortController();
    let timer;

    // ISR can serve an older page on the first visit after a quiet period.
    async function refresh() {
      try {
        const res = await fetch('/api/journal-blocks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ids: entries.map(entry => entry.id) }),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('Could not refresh journal media');
        const { results } = await res.json();
        const urls = {};
        for (const { content } of results) {
          for (const block of content) {
            if (block.type === 'image' || block.type === 'video')
              urls[block.id] = mediaSource(block);
          }
        }
        if (controller.signal.aborted) return;
        const partial = results.some(result => result.error);
        setUrls(previous => ({ ...previous, ...urls }));
        setFailed(partial);
        timer = setTimeout(refresh, partial ? 60000 : 50 * 60 * 1000);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }

    timer = setTimeout(refresh, Math.max(0, expiresAt - Date.now() - 60000));
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [entries, expiresAt]);

  return { urls, failed };
}

function mediaGrid(count) {
  if (count === 1) return ['grid-cols-1', '(min-width: 768px) 75vw, 100vw'];
  if (count === 8) return ['grid-cols-2 md:grid-cols-4', '(min-width: 768px) 19vw, 50vw'];
  if (count === 6 || count % 2) return ['grid-cols-3', '(min-width: 768px) 25vw, 33vw'];
  return ['grid-cols-2', '(min-width: 768px) 38vw, 50vw'];
}

const Entry = memo(function Entry({ entry, urls }) {
  const ref = useRef(null);
  const [nearby, setNearby] = useState(false);
  // Avoid expanding every signed URL into a full srcset during initial render.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([target]) => {
        if (target.isIntersecting) {
          setNearby(true);
          observer.disconnect();
        }
      },
      { rootMargin: '800px 0px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const [columns, sizes] = mediaGrid(entry.media.length);
  return (
    <article ref={ref} id={entry.id} className="pb-12 md:pb-16 text-white">
      <div className="pb-2 md:w-1/2">
        <h1 className="body mb-1">{entry.title}</h1>
        <p className="caption opacity-40">{entry.label}</p>
        {entry.paragraphs.map((line, index) => (
          <p key={index} className="body pt-2">
            {line.map(({ text, bold, italic }, i) => (
              <span key={i} className={cn(bold && 'font-bold', italic && 'italic')}>
                {text}
              </span>
            ))}
          </p>
        ))}
      </div>
      {entry.media.length > 0 && (
        <div className={cn('grid mt-2 gap-2 md:gap-4', columns)}>
          {entry.media.map(({ id, type, alt }) => (
            <div key={id} className="relative aspect-[3/4] bg-white/[.03]">
              {nearby &&
                urls?.[id] &&
                (type === 'image' ? (
                  <FadingImage
                    remote
                    hideTextMobile
                    src={urls[id]}
                    alt={alt}
                    sizes={sizes}
                    className="object-cover"
                  />
                ) : (
                  <video className="w-full h-full" src={urls[id]} controls preload="none" />
                ))}
            </div>
          ))}
        </div>
      )}
    </article>
  );
});

function Contents({ entries }) {
  const [active, setActive] = useState(entries[0]?.id);

  useEffect(() => {
    const elements = entries.map(({ id }) => document.getElementById(id));
    const observer = new IntersectionObserver(
      changes => {
        for (const change of changes) {
          if (change.isIntersecting) setActive(change.target.id);
        }
      },
      { rootMargin: '-80px 0px -65% 0px' }
    );
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [entries]);

  return (
    <nav className="overflow-y-auto col-start-1 col-end-4 sticky hidden md:block top-20 h-[calc(100dvh-6rem)]">
      {entries.map(({ id, title, monthDay, year }, index) => (
        <div key={id}>
          {year !== entries[index - 1]?.year && (
            <h3 className={cn('caption text-white opacity-60 mb-2', index > 0 && 'mt-4')}>
              {year}
            </h3>
          )}
          <button
            className="w-full group gap-2 flex items-center text-left"
            onClick={() => {
              setActive(id);
              document.getElementById(id).scrollIntoView({
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'instant'
                  : 'smooth',
              });
            }}
          >
            <span
              className={cn(
                'shrink-0 transition-all group-hover:w-12 h-[2px] rounded-full',
                active === id ? 'bg-yellow-300 w-9' : 'w-10 bg-white/20 group-hover:bg-white'
              )}
            />
            <span className="body text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 truncate">
              <span className="text-yellow-300 mr-1">{monthDay}</span>
              {title}
            </span>
          </button>
        </div>
      ))}
    </nav>
  );
}

export default function Journal({ entries, sources, expiresAt }) {
  const { urls, failed } = useMediaSources(entries, sources, expiresAt);

  return (
    <main>
      <GridContainer>
        <Contents entries={entries} />
        <div className="col-start-1 col-end-13 md:col-start-4 pt-6">
          {failed && (
            <p role="alert" className="body text-white">
              Could not refresh photos. Reload to try again.
            </p>
          )}
          {entries.map(entry => (
            <Entry key={entry.id} entry={entry} urls={urls} />
          ))}
        </div>
      </GridContainer>
    </main>
  );
}
