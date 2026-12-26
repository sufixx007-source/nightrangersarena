import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Game } from '@/data/games';

/** The figure of a game on its own color, like its app icon. Games without a figure show the icon itself. */
export function GamePicture({ game, className = '' }: { game: Game; className?: string }) {
  return (
    <span className={`pic ${className}`} style={{ '--c': game.color } as CSSProperties}>
      <img className={game.hero ? 'pic-figure' : 'pic-photo'} src={game.hero ?? game.icon} alt="" />
    </span>
  );
}

export default function GameCard({ game }: { game: Game }) {
  return (
    <Link href={`/games/${game.slug}`} className="card">
      <GamePicture game={game} />
      <strong>{game.name}</strong>
      <span className="card-kind">{game.kind}</span>
      <span className={game.live ? 'card-state card-live' : 'card-state'}>{game.live ? 'On Google Play' : 'Coming soon'}</span>
    </Link>
  );
}
