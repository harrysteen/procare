import Counter from "./Counter";
import { COUNTERS } from "@/lib/site";

/** Blue gradient band with the white counters card (home and About Us). */
export default function Stats() {
  return (
    <section className="stats">
      <div className="stats-overlay" />
      <div className="container stats-inner">
        <div className="stats-card">
          {COUNTERS.map((c) => (
            <div className="stat" key={c.label}>
              <Counter to={c.value} suffix={c.suffix} />
              <div className="stat-label">
                <p>{c.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
