import type { Game } from '@/data/games';
import { inShort } from '@/data/policy';

export default function InShort({ game }: { game?: Game }) {
  return (
    <section className="wrap" aria-label="In short">
      <div className="short">
        {inShort(game).map((f) => (
          <div key={f.title}>
            <h2>{f.title}</h2>
            <p>{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
