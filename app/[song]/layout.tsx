import type { Metadata } from 'next';
import { toJsonLd } from '@/lib/json-ld';

export default async function SongLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ song: string }>
}) {
  const resolvedParams = await params;
  if (!resolvedParams?.song) {
    return <>{children}</>;
  }
  const { createServiceRoleClient } = await import('@/lib/supabase/service');
  const supabase = createServiceRoleClient();
  if (!supabase) {
    return <>{children}</>;
  }
  const slugParam = resolvedParams.song.toLowerCase();

  let song: any = null;
  try {
    const { data } = await supabase
      .from('songs')
      .select('*')
      .eq('slug', slugParam)
      .single();
    song = data;
  } catch {}

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nexdrak.com';
  const canonical = `${siteUrl}/${slugParam}`;
  const imageUrl = song?.cover_image_url || `${siteUrl}/nexdrak_opengraph.webp`;

  let albumTracks: any[] = [];
  if (song?.type === 'album' && song?.album_name) {
    try {
      const { data: tracks } = await supabase
        .from('songs')
        .select('*')
        .eq('album_name', song.album_name)
        .order('title', { ascending: true });
      albumTracks = tracks || [];
    } catch {}
  }

  let streamingLinks: any[] = [];
  if (song?.id) {
    try {
      const { data: links } = await supabase
        .from('streaming_links')
        .select('*')
        .eq('song_id', song.id)
        .order('is_primary', { ascending: false })
        .order('platform');
      streamingLinks = links || [];
    } catch {}
  }

  const serializeDateForLd = (date: any) => {
    if (!date) return undefined;
    try {
      return new Date(date).toISOString().slice(0, 10);
    } catch {
      return undefined;
    }
  };

  const jsonLd =
    song?.type === 'album'
      ? {
          '@context': 'https://schema.org',
          '@type': 'MusicAlbum',
          name: song?.album_name || song?.title,
          byArtist: song?.artist
            ? { '@type': 'MusicGroup', name: song.artist }
            : undefined,
          image: imageUrl,
          datePublished: serializeDateForLd(song?.release_date),
          numTracks: albumTracks?.length || undefined,
          track:
            albumTracks?.map((t, index) => ({
              '@type': 'MusicRecording',
              name: t?.title,
              position: index + 1,
              inAlbum: song?.album_name
                ? { '@type': 'MusicAlbum', name: song.album_name }
                : undefined,
              byArtist: song?.artist
                ? { '@type': 'MusicGroup', name: song.artist }
                : undefined,
              image: t?.cover_image_url || imageUrl,
              datePublished: serializeDateForLd(t?.release_date),
              url: canonical,
            })) || undefined,
          url: canonical,
        }
      : song
      ? {
          '@context': 'https://schema.org',
          '@type': 'MusicRecording',
          name: song?.title,
          byArtist: song?.artist
            ? { '@type': 'MusicGroup', name: song.artist }
            : undefined,
          image: imageUrl,
          datePublished: serializeDateForLd(song?.release_date),
          inAlbum: song?.album_name
            ? { '@type': 'MusicAlbum', name: song.album_name }
            : undefined,
          url: canonical,
          audio:
            streamingLinks?.map((l) => l?.url).filter(Boolean) || undefined,
          sameAs:
            streamingLinks?.map((l) => l?.url).filter(Boolean) || undefined,
        }
      : null;

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: toJsonLd(jsonLd),
          }}
        />
      ) : null}
      {children}
    </>
  );
}

export async function generateMetadata(
  { params }: { params: Promise<{ song: string }> }
): Promise<Metadata> {
  const { createServiceRoleClient } = await import('@/lib/supabase/service');
  const resolvedParams = await params;
  const slugParam = resolvedParams.song.toLowerCase();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nexdrak.com';
  const canonical = `${siteUrl}/${slugParam}`;
  const supabase = createServiceRoleClient();
  if (!supabase) {
    return {
      title: 'Music',
      description: 'Discover NexDrak music releases.',
      alternates: { canonical },
    };
  }

  let song: any = null;
  try {
    const { data } = await supabase
      .from('songs')
      .select('*')
      .eq('slug', slugParam)
      .single();
    song = data;
  } catch {}

  const title = song?.title ? `${song.title} ` : 'Music';
  const description = song?.artist
    ? `Listen to ${song.title} by ${song.artist}.`
    : 'Discover NexDrak music releases.';
  const imageUrl = song?.cover_image_url || `${siteUrl}/nexdrak_opengraph.webp`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: 'music.song',
      url: canonical,
      title,
      description,
      siteName: 'NexDrak',
      images: [{ url: imageUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
      creator: '@nexdrak',
    },
  };
}
