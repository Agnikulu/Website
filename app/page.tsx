import Image from "next/image";

import { CityRun, InterestIcon, Star } from "@/components/art";
import { Atlas } from "@/components/atlas";
import { Badge } from "@/components/badge";
import { KpiTabs, Kpis } from "@/components/kpi-tabs";
import { Nav } from "@/components/nav";
import { Reveal } from "@/components/reveal";
import { TravelReel } from "@/components/travel-reel";
import { WikiSurgePreview } from "@/components/wikisurge-preview";
import {
  cases,
  interests,
  research,
  site,
  spotlight,
  travel,
  visits,
  type Logo,
} from "@/config/content";

function Mark({ logo, sizes }: { logo: Logo; sizes: string }) {
  return (
    <span className="mark" style={{ width: logo.w }}>
      <Image
        src={logo.src}
        alt={logo.alt}
        fill
        sizes={sizes}
        unoptimized={logo.src.endsWith(".svg")}
      />
    </span>
  );
}

function Heading({
  sw,
  rest,
  as: Tag = "h2",
}: {
  sw: string;
  rest: string;
  as?: "h2" | "h3";
}) {
  return (
    <Tag className="disp rv" style={{ marginTop: 12 }}>
      <span className="sw">{sw}</span>
      {rest}
    </Tag>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t} className="tg">
          {t}
        </span>
      ))}
    </div>
  );
}

const ext = { target: "_blank", rel: "noopener" } as const;

export default function Home() {
  return (
    <>
      <Reveal />
      <Nav />

      {/* COVER */}
      <header className="cover" id="top">
        <div className="wrap">
          <div className="cover-grid">
            <div className="cover-txt">
              <Star className="star" />
              <h1>
                <span className="sw">{site.first[0]}</span>
                {site.first.slice(1)}{" "}
                <span className="l2">
                  <span className="sw">{site.last[0]}</span>
                  {site.last.slice(1)}
                </span>
              </h1>
              <div className="by">{site.school}</div>
              <p className="tag">
                Some of my best code exists to <b>make other code fail</b>.
              </p>
              <div className="ctas">
                <a className="btn fill" href="#work">
                  View my work ↓
                </a>
                <a className="btn" href={site.linkedin} {...ext}>
                  LinkedIn ↗
                </a>
                <a className="btn" href={site.github} {...ext}>
                  GitHub ↗
                </a>
              </div>
            </div>
            <Badge />
          </div>
        </div>
        <div className="cover-rule" />
      </header>

      {/* ABOUT */}
      <section className="red about" id="about">
        <div className="wrap about-grid">
          <div>
            <div className="label rv">about me</div>
            <Heading sw="B" rest="iography" />
            <p className="body rv">
              Hi, I&apos;m <b>Agnik</b>. I study <b>Computer Science</b> at the{" "}
              <b>University of Maryland</b>, with a minor in Technology
              Entrepreneurship.
            </p>
            <p className="body rv">
              I like problems where software has to make a real call: which
              route a shipment takes, what a policy actually says, which story
              is breaking right now. Most of my work sits where{" "}
              <b>AI meets infrastructure</b>: agents, retrieval, and the data
              systems underneath them.
            </p>
            <p className="body rv">
              I&apos;ve done that as an engineer at <b>Tesla</b>, <b>AWS</b>,{" "}
              <b>Amazon Leo</b> and <b>Booz Allen Hamilton</b>, and as a
              researcher at <b>UCSF</b> and <b>Stanford Medicine</b>, where my
              work on AI in healthcare has been published.
            </p>
          </div>
          <div className="polaroid-wrap rv">
            <div className="polaroid">
              <span className="tape" />
              <div className="pic">
                <Image
                  src="/agnik-about.jpg"
                  alt={site.name}
                  fill
                  sizes="(max-width: 760px) 300px, 360px"
                  quality={90}
                />
              </div>
              <div className="cap">Hi, I&apos;m Agnik!</div>
            </div>
          </div>
        </div>
        <CityRun say="ship it!" />
      </section>

      {/* INTERESTS */}
      <section id="interests" style={{ paddingBottom: 40 }}>
        <div className="wrap center">
          <div className="label rv">what pulls me in</div>
          <Heading sw="M" rest="y interests" />
          <div className="str-grid">
            {interests.map((s, i) => (
              <a key={s.title} className="s3 rv" href={s.href}>
                <div className="s3-top">
                  <span className="s3-ic">
                    <InterestIcon name={s.icon} />
                  </span>
                  <span className="s3-n">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="s3-go">View work →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section id="work" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="center">
            <div className="label rv">real systems · real results</div>
            <Heading sw="F" rest="eatured work" />
          </div>

          <article className="spot rv" id={spotlight.id}>
            <div>
              <div className="co">{spotlight.co}</div>
              <h3 className="disp">
                <span className="sw">{spotlight.sw}</span>
                {spotlight.title}
              </h3>
              <p className="ctx">{spotlight.ctx}</p>
              <div className="didh">The work</div>
              <p className="did">{spotlight.body}</p>
              <Tags items={spotlight.tags} />
            </div>
            <div className="bigstats">
              <div className="frame rot spot-frame">
                <span className="tape" />
                <div className="ph" style={{ background: spotlight.logo.bg }}>
                  <Mark logo={spotlight.logo} sizes="200px" />
                </div>
              </div>
              <div className="bs w">
                <b>{spotlight.stats[0].n}</b>
                <span>{spotlight.stats[0].t}</span>
              </div>
              <div className="bs">
                <b>{spotlight.stats[1].n}</b>
                <span>{spotlight.stats[1].t}</span>
              </div>
              <div className="bs wide">
                <b>{spotlight.stats[2].n}</b>
                <span>{spotlight.stats[2].t}</span>
              </div>
            </div>
          </article>

          {cases.map((c, i) => (
            <article
              key={c.id}
              className={`case${i % 2 ? " flip" : ""}`}
              id={c.id}
            >
              <div className="vis rv">
                {c.logo && (
                  <>
                    <span className="ging-corner" />
                    <div
                      className={`frame${i % 2 ? "" : " rot"}`}
                      style={{ background: c.logo.bg }}
                    >
                      <span className="tape" />
                      <div className="ph">
                        <Mark
                          logo={c.logo}
                          sizes="(max-width: 760px) 60vw, 340px"
                        />
                      </div>
                    </div>
                  </>
                )}
                {c.site && (
                  <a
                    className="site"
                    href={c.site.url}
                    {...ext}
                    aria-label={`Visit ${c.site.name}`}
                  >
                    <div className="sbar">
                      <i />
                      <i />
                      <i />
                      <span>{c.site.label}</span>
                    </div>
                    <WikiSurgePreview />
                  </a>
                )}
              </div>
              <div className="rv">
                <div className="co">{c.co}</div>
                <h3>
                  <span className="sw">{c.sw}</span>
                  {c.title}
                </h3>
                <p className="ctx">{c.ctx}</p>
                <div className="didh">The work</div>
                <p className="did">{c.body}</p>
                {c.tabs ? (
                  <KpiTabs tabs={c.tabs} />
                ) : (
                  c.kpis && <Kpis kpis={c.kpis} />
                )}
                <Tags items={c.tags} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="label rv">in the lab</div>
          <Heading sw="R" rest="esearch" />
          <p className="lede rv">
            Applied ML for health, built to run where people actually are: on
            their wrists and their phones. Four papers so far, across two labs.
          </p>
          <div className="xp">
            {research.roles.map((r) => (
              <div key={r.org} className="xrow rv">
                <div className="lgo" style={{ background: r.logo.bg }}>
                  <Mark logo={r.logo} sizes="64px" />
                </div>
                <div>
                  <h4>{r.org}</h4>
                  <div className="role">{r.role}</div>
                </div>
                <div>
                  <p>{r.text}</p>
                  <Tags items={r.tags} />
                  <div className="pubs">
                    <div className="pubh">published</div>
                    {r.pubs.map((pub) => (
                      <a
                        key={pub.href}
                        className="pub"
                        href={pub.href}
                        {...ext}
                      >
                        <div>
                          <b>{pub.title}</b>
                          <span>
                            <i>{pub.venue}</i> · {pub.year}
                          </span>
                        </div>
                        <em>read ↗</em>
                      </a>
                    ))}
                  </div>
                  <details>
                    <summary>details</summary>
                    <ul>
                      {r.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </details>
                </div>
                <div className="dt">
                  {r.when}
                  <br />
                  {r.where}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAVEL */}
      <section id="travel" style={{ paddingTop: 20, paddingBottom: 90 }}>
        <div className="wrap travel-head">
          <div>
            <div className="label rv">on the road</div>
            <Heading sw="T" rest="ravel" />
            <p className="lede rv">
              Slowly pinning the world. First stop: {travel.trip}, from the
              Amalfi Coast to Rome, Capri and Matera.
            </p>
            <p className="travel-hint rv">
              drag the reel · click a frame to open it ↓
            </p>
          </div>
          <Atlas visits={visits} />
        </div>
        <div className="reelwrap" aria-label={`${travel.trip} photo reel`}>
          <TravelReel photos={travel.photos} />
        </div>
      </section>
    </>
  );
}
