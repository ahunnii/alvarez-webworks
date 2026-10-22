import { PRICING } from "~/content";
import { Reveal } from "./reveal";

/**
 * The Community Door + what-moves-the-price + honest vs-DIY table.
 * Used on /pricing. Mobile: table wraps in overflow-x-auto so it
 * scrolls instead of squeezing.
 */
export function AffordabilityBlock() {
  const { community, whatMovesThePrice, vsDiy } = PRICING;

  return (
    <div className="mt-20 space-y-16">
      {/* Community door */}
      <div>
        <Reveal>
          <p className="eyebrow">{community.eyebrow}</p>
          <h2 className="font-display mt-2 max-w-2xl text-3xl font-semibold text-fg md:text-4xl">
            {community.headline}
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {community.doors.map((d, i) => (
            <Reveal key={d.title} delay={i * 70}>
              <div className="card h-full p-6 md:p-7">
                <h3 className="font-display text-lg font-semibold text-fg">{d.title}</h3>
                <p className="mt-2 leading-relaxed text-body">{d.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-2">{community.note}</p>
      </div>

      {/* What moves the price */}
      <Reveal>
        <div className="card max-w-2xl p-7 md:p-8">
          <h3 className="font-display text-lg font-semibold text-fg">What moves the price</h3>
          <ul className="mt-4 space-y-2 text-[15px] text-body">
            {whatMovesThePrice.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <span className="text-muted-2" aria-hidden="true">
                  ✓
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* vs DIY */}
      <div>
        <Reveal>
          <h2 className="font-display max-w-2xl text-2xl font-semibold text-fg md:text-3xl">
            Me vs. a DIY builder
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-body">{vsDiy.intro}</p>
        </Reveal>
        <Reveal delay={80}>
          <div className="mt-6 overflow-x-auto rounded-3xl border border-line">
            <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-line bg-surface-2">
                  <th scope="col" className="p-4 font-sans font-medium text-fg">
                    &nbsp;
                  </th>
                  <th scope="col" className="p-4 font-sans font-medium text-fg">
                    Wix / Squarespace
                  </th>
                  <th scope="col" className="p-4 font-sans font-medium text-fg">
                    Alvarez Webworks
                  </th>
                </tr>
              </thead>
              <tbody>
                {vsDiy.rows.map((row) => (
                  <tr key={row.aspect} className="border-b border-line last:border-0">
                    <th
                      scope="row"
                      className="p-4 align-top font-sans font-medium text-fg"
                    >
                      {row.aspect}
                    </th>
                    <td className="p-4 align-top text-body">{row.diy}</td>
                    <td className="p-4 align-top text-body">{row.mine}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
