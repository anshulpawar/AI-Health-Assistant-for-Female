import React, { useEffect, useState } from 'react';
import './SpotifyEmbed.css';

const PLAYLIST_BY_MOOD = {
  happy: {
    url: 'https://open.spotify.com/embed/playlist/37i9dQZF1DXdPec7aLTmlC',
    caption: 'Music for your happy soul 🌸',
    toneClass: 'tone-happy',
  },
  anxious: {
    url: 'https://open.spotify.com/embed/playlist/37i9dQZF1DWWQRwui0ExPn',
    caption: 'Soft sounds to calm an overthinking mind 🌿',
    toneClass: 'tone-anxious',
  },
  tired: {
    url: 'https://open.spotify.com/embed/playlist/37i9dQZF1DX504r1DvyvxG',
    caption: 'Gentle tracks for a tired heart and body 💤',
    toneClass: 'tone-tired',
  },
  sad: {
    url: 'https://open.spotify.com/embed/playlist/37i9dQZF1DX7qK8ma5wgG1',
    caption: 'Tender songs to help you feel and heal 💗',
    toneClass: 'tone-sad',
  },
  pumped: {
    url: 'https://open.spotify.com/embed/playlist/37i9dQZF1DX70RN3TfWWJh',
    caption: 'High-energy tracks for your unstoppable mode 🔥',
    toneClass: 'tone-pumped',
  },
  meh: {
    url: 'https://open.spotify.com/embed/playlist/37i9dQZF1DX4WYpdgoIcn6',
    caption: 'Neutral, cozy vibes for in-between days 🍃',
    toneClass: 'tone-meh',
  },
};

function SpotifyEmbed({ mood }) {
  const [activeMood, setActiveMood] = useState(mood);
  const [outgoingMood, setOutgoingMood] = useState('');

  useEffect(() => {
    if (mood === activeMood) {
      return undefined;
    }

    // Keep previous playlist briefly so we can animate it out while the new one enters.
    setOutgoingMood(activeMood);
    setActiveMood(mood);

    const timer = setTimeout(() => {
      setOutgoingMood('');
    }, 420);

    return () => clearTimeout(timer);
  }, [mood, activeMood]);

  const activePlaylist = PLAYLIST_BY_MOOD[activeMood];
  const outgoingPlaylist = outgoingMood ? PLAYLIST_BY_MOOD[outgoingMood] : null;

  return (
    <section className="spotify-card vibe-card" aria-label="Mood matched Spotify embed">
      <header className={`spotify-header ${activePlaylist.toneClass}`}>
        <h3>Your Soundtrack Right Now 🎵</h3>
        <span className="music-note" aria-hidden="true">🎵</span>
      </header>

      <div className="spotify-frame-stack">
        {outgoingPlaylist && (
          <div className="spotify-frame frame-out">
            <iframe
              src={outgoingPlaylist.url}
              width="100%"
              height="152"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title={`Outgoing ${outgoingMood} playlist`}
            />
          </div>
        )}

        <div className={`spotify-frame ${outgoingPlaylist ? 'frame-in' : 'frame-idle'}`} key={activeMood}>
          <iframe
            src={activePlaylist.url}
            width="100%"
            height="152"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title={`${activeMood} playlist`}
          />
        </div>
      </div>

      <p className="spotify-caption">{activePlaylist.caption}</p>
    </section>
  );
}

export default SpotifyEmbed;
