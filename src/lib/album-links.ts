import spotify from '../data/spotify.json';

// Where to hear an album. Apple Music links are exact; Spotify links are too where
// data/spotify.json has the album, and otherwise open a search for the artist and album. Apple's "(DJ Mix)" releases aren't on Spotify, so they get no Spotify link.
export function albumLinks(a: { id: number; title: string; artist: string; url: string }) {
  const links = [{ label: 'Apple Music', url: a.url }];
  if (!/\(DJ Mix\)/.test(a.title)) {
    const id = (spotify as Record<string, string>)[a.id];
    const title = a.title.replace(/ - (EP|Single)$/, '').replace(/\s*[([][^)\]]*(Remaster|Edition|Version|Deluxe|Mix\b|Soundtrack|Motion Picture|Recording)[^)\]]*[)\]]/gi, '');
    const artist = a.artist.split(/, | & /)[0];
    links.push({ label: 'Spotify', url: id ? `https://open.spotify.com/album/${id}` : `https://open.spotify.com/search/${encodeURIComponent(`${artist} ${title}`)}/albums` });
  }
  return links;
}
