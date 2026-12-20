import { PRINCIPLES } from "@/data/content";
import { Shell } from "@/components/ui/Shell";

export function Philosophy() {
  return (
    <section className="border-t border-white/10 py-24">
      <Shell>
        <p className="kicker">Engineering philosophy</p>
        <h2 className="display mt-4 max-w-3xl text-4xl text-paper md:text-6xl">Restraint is the performance.</h2>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <article key={item.index} className="border-t border-white/15 pt-6">
              <p className="text-xs tracking-[0.22em] text-ice">{item.index}</p>
              <h3 className="display mt-4 text-3xl text-paper">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-mist">{item.body}</p>
            </article>
          ))}
        </div>
      </Shell>
    </section>
  );
}
