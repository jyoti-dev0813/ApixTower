import { TESTIMONIALS } from "@/data/content";
import { Shell } from "@/components/ui/Shell";
import { Magnetic } from "@/components/ui/Magnetic";

export function Testimonials() {
  return (
    <section className="border-t border-white/10 py-24">
      <Shell>
        <p className="kicker">Fictional impressions</p>
        <h2 className="display mt-4 max-w-3xl text-4xl text-paper md:text-6xl">Written for the brand, not collected from owners.</h2>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote key={item.name} className="rounded-3xl border border-white/10 bg-panel p-7">
              <p className="text-lg leading-relaxed text-silver">{item.quote}</p>
              <footer className="mt-8 text-sm text-mist">
                {item.name}
                <span className="mt-1 block text-xs uppercase tracking-[0.18em]">{item.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </Shell>
    </section>
  );
}

export function TestDriveCta() {
  return (
    <section className="border-t border-white/10 py-24">
      <Shell>
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,#1d4ed8,transparent_42%),linear-gradient(#10131a,#07080b)] px-6 py-16 md:px-14">
          <p className="kicker">Test drive</p>
          <h2 className="display mt-4 max-w-3xl text-4xl text-paper md:text-6xl">Request a studio conversation.</h2>
          <p className="mt-5 max-w-xl text-mist">
            The enquiry form checks your details on this device. It does not book a drive, because no service is connected.
          </p>
          <div className="mt-8">
            <Magnetic href="/contact?interest=test-drive" className="rounded-full bg-paper px-5 py-3 text-sm text-ink">
              Start an enquiry
            </Magnetic>
          </div>
        </div>
      </Shell>
    </section>
  );
}
