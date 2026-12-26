import { IN_SHORT } from '@/data/policy';

export default function InShort() {
  return (
    <section className="wrap" aria-label="In short">
      <div className="short">
        {IN_SHORT.map((f) => (
          <div key={f.title}>
            <h2>{f.title}</h2>
            <p>{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
