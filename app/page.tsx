import {
  adminRoles,
  award,
  education,
  funded,
  interests,
  ledger,
  membership,
  nptel,
  patents,
  profile,
  programmes,
  publications,
} from "./data";
import Publications from "./components/Publications";

const nav = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#publications", label: "Publications" },
  { href: "#patents", label: "Patents" },
  { href: "#development", label: "Development" },
  { href: "#contact", label: "Contact" },
];

const nodes: [number, number][] = [
  [60, 80], [150, 40], [250, 90], [340, 60], [110, 170], [210, 160], [310, 180], [380, 140],
  [70, 270], [170, 290], [270, 260], [350, 300], [120, 360], [240, 350], [330, 380],
];
const edges: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [3, 7], [2, 6], [4, 5], [5, 6], [6, 7], [4, 8],
  [5, 9], [5, 10], [6, 10], [7, 11], [8, 9], [9, 10], [10, 11], [9, 12], [10, 13], [11, 14],
  [12, 13], [13, 14],
];
const live = new Set([1, 5, 10, 13]);

function Network() {
  return (
    <svg className="network" viewBox="0 0 440 420" aria-hidden="true" focusable="false">
      {edges.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={live.has(i) ? 7 : 4}
          className={live.has(i) ? "node node-live" : "node"}
        />
      ))}
    </svg>
  );
}

function Ledger() {
  const rows = ledger();
  const max = Math.max(...rows.map((r) => r.papers + r.patents));
  return (
    <figure className="ledger">
      <figcaption>Papers, books and patents per year since 2022, counted from the CV.</figcaption>
      <div className="ledger-bars" aria-hidden="true">
        {rows.map((r, i) => {
          const total = r.papers + r.patents;
          return (
            <div className="bar-col" key={r.year}>
              <span className="bar-total">{total}</span>
              <div
                className="bar"
                style={{ height: `${(total / max) * 100}%`, animationDelay: `${i * 90}ms` }}
              >
                <span className="seg seg-patents" style={{ flexGrow: r.patents }} />
                <span className="seg seg-papers" style={{ flexGrow: r.papers }} />
              </div>
              <span className="bar-year">{r.year}</span>
            </div>
          );
        })}
      </div>
      <table className="sr-only">
        <caption>Output per year</caption>
        <thead>
          <tr>
            <th>Year</th>
            <th>Papers and books</th>
            <th>Patents</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.year}>
              <td>{r.year}</td>
              <td>{r.papers}</td>
              <td>{r.patents}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="legend">
        <span className="key key-papers" /> Papers and books
        <span className="key key-patents" /> Patents
      </p>
    </figure>
  );
}

export default function Home() {
  const years = Array.from(new Set(programmes.map((p) => p.year))).sort((a, b) => b - a);
  const conf = publications.filter((p) => p.kind === "Conference").length;
  const journal = publications.filter((p) => p.kind === "Journal").length;
  const books = publications.filter((p) => p.kind === "Book").length;

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="topbar">
        <div className="container topbar-inner">
          <a className="brand" href="#top" aria-label="M. Maria Sampoornam, top of page">
            <span className="brand-mark" aria-hidden="true">MMS</span>
            <span className="brand-name">{profile.name}</span>
          </a>
          <nav aria-label="Sections">
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <Network />
          <div className="container hero-inner">
            <div className="hero-copy">
              <h1>{profile.name}</h1>
              <span className="rule" aria-hidden="true" />
              <p className="hero-role">{profile.role}</p>
              <p className="hero-place">
                {profile.institution}, {profile.place}
              </p>
              <p className="hero-lede">
                Research in cloud computing, machine learning, and the security of group and
                vehicular networks. Currently pursuing a Ph.D. at Anna University, Chennai.
              </p>
              <p className="hero-actions">
                <a className="btn btn-gold" href="#publications">See publications</a>
                <a className="btn btn-ghost" href={`mailto:${profile.email}`}>Send an email</a>
              </p>
            </div>
          </div>
          <div className="container">
            <dl className="stats">
              <div>
                <dt>Journal and conference papers</dt>
                <dd>{journal + conf}</dd>
              </div>
              <div>
                <dt>Patents and designs</dt>
                <dd>{patents.length}</dd>
              </div>
              <div>
                <dt>Books published</dt>
                <dd>{books}</dd>
              </div>
              <div>
                <dt>Google Scholar citations</dt>
                <dd>{profile.citations}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="band" id="about" aria-labelledby="h-about">
          <div className="container about-grid">
            <div>
              <h2 id="h-about">About</h2>
              <p className="prose">{profile.summary}</p>
              <h3 className="sub">Research interests</h3>
              <ul className="chips">
                {interests.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <p className="note">
                {membership}. {award}.
              </p>
            </div>
            <Ledger />
          </div>
        </section>

        <section className="band alt" id="education" aria-labelledby="h-edu">
          <div className="container">
            <h2 id="h-edu">Education and role</h2>
            <div className="edu-grid">
              {education.map((e, i) => (
                <article key={e.degree} className={i === 0 ? "edu edu-current" : "edu"}>
                  <p className="edu-when">{e.when}</p>
                  <h3>{e.degree}</h3>
                  <p>{e.school}</p>
                  {e.score ? <p className="edu-score">{e.score}</p> : null}
                </article>
              ))}
            </div>

            <div className="role">
              <p className="role-when">29 August 2022 to present, 4 years</p>
              <h3>Assistant Professor, Department of Information Technology</h3>
              <p>
                {profile.institution}, {profile.place}
              </p>
            </div>

            <h3 className="sub">Administrative responsibilities</h3>
            <ul className="tiles">
              {adminRoles.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band" id="publications" aria-labelledby="h-pub">
          <div className="container">
            <h2 id="h-pub">Publications</h2>
            <p className="note intro">
              {journal} journal articles, {conf} conference papers, {books} books and one book chapter.
              Full records are on{" "}
              <a href={profile.links.scholar} target="_blank" rel="noopener noreferrer">
                Google Scholar
              </a>
              ,{" "}
              <a href={profile.links.scopus} target="_blank" rel="noopener noreferrer">
                Scopus
              </a>{" "}
              and{" "}
              <a href={profile.links.orcid} target="_blank" rel="noopener noreferrer">
                ORCID
              </a>
              .
            </p>
            <Publications items={publications} />
            <div className="funded">
              <h3>Funded projects</h3>
              <p>{funded.text}</p>
            </div>
          </div>
        </section>

        <section className="band alt" id="patents" aria-labelledby="h-pat">
          <div className="container">
            <h2 id="h-pat">Patents and designs</h2>
            <p className="note intro">
              {patents.length} Indian patent and design records in IoT, healthcare, robotics and
              energy.
            </p>
            <ul className="patent-grid">
              {patents.map((p) => (
                <li key={p.id} className="patent">
                  <span className={p.status === "Filed" ? "badge badge-filed" : "badge"}>
                    {p.status}
                  </span>
                  <h3>{p.title}</h3>
                  <p>
                    Indian {p.kind.toLowerCase()}, {p.number}
                  </p>
                  <p className="patent-date">{p.date}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band" id="development" aria-labelledby="h-dev">
          <div className="container">
            <h2 id="h-dev">Professional development</h2>
            <h3 className="sub">NPTEL certifications</h3>
            <ul className="certs">
              {nptel.map((c) => (
                <li key={c.title}>
                  <span className="cert-title">{c.title}</span>
                  <span className="cert-meta">
                    {c.level ? `${c.level}, ` : ""}
                    {c.when}
                  </span>
                </li>
              ))}
            </ul>

            <h3 className="sub">Faculty development programmes, workshops and training</h3>
            <p className="note">
              {programmes.length} programmes since 2022. Open a year to see them.
            </p>
            <div className="years">
              {years.map((y, idx) => (
                <details key={y} open={idx === 0}>
                  <summary>
                    <span className="year-label">{y}</span>
                    <span className="year-count">
                      {programmes.filter((p) => p.year === y).length} programmes
                    </span>
                  </summary>
                  <ul className="programmes">
                    {programmes
                      .filter((p) => p.year === y)
                      .map((p) => (
                        <li key={p.title + p.when}>
                          <p className="prog-title">{p.title}</p>
                          <p className="prog-meta">
                            {p.type}, {p.org}. {p.when}
                            {p.days ? `, ${p.days}` : ""}
                          </p>
                        </li>
                      ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="h-contact">
          <div className="container contact-inner">
            <h2 id="h-contact">Get in touch</h2>
            <p>For research collaboration, student projects or academic enquiries, write to Maria.</p>
            <p>
              <a className="btn btn-gold" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </p>
            <ul className="links">
              <li>
                <a href={profile.links.scholar} target="_blank" rel="noopener noreferrer">
                  Google Scholar
                </a>
              </li>
              <li>
                <a href={profile.links.scopus} target="_blank" rel="noopener noreferrer">
                  Scopus ({profile.scopusId})
                </a>
              </li>
              <li>
                <a href={profile.links.orcid} target="_blank" rel="noopener noreferrer">
                  ORCID
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="container">
          {profile.tagline.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </footer>
    </>
  );
}
