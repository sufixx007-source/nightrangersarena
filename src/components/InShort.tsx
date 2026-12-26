import { IN_SHORT } from '@/data/policy';

export default function InShort() {
  return (
    <section className="wrap short" aria-label="In short">
      {IN_SHORT.map((f) => (
        <div key={f.title}>
          <h2>{f.title}</h2>
          <p>{f.text}</p>
        </div>
      ))}
    </section>
  );
}
