import Enquire from "@/components/Enquire";
import Hero from "@/components/Hero";
import Line from "@/components/Line";
import Nav from "@/components/Nav";
import Picture from "@/components/Picture";
import UpClose from "@/components/UpClose";
import { Open, ViewerProvider } from "@/components/Viewer";
import { details, instagram, works, type Work } from "@/works";

const by = (slug: string) => works.find((w) => w.slug === slug)!;
const glow = (w: Work) => ({ "--glow": w.glow }) as React.CSSProperties;

export default function Home() {
  return (
    <ViewerProvider>
      <a className="skip" href="#collection">Skip to the collection</a>
      <Nav />
      <Hero />

      <main>
        <section id="collection" aria-labelledby="collection-title">
          <div className="head">
            <h2 id="collection-title">The collection</h2>
            <p>Ten works from 2026. Open any painting to see it closer and read what the artist wrote about it.</p>
          </div>
          <ol className="hang">
            {works.map((w) => (
              <li key={w.slug} className={`at-${w.slug}`} style={glow(w)}>
                <Open slug={w.slug} label={`Look closer at ${w.title}`} className="frame">
                  <Picture view={w.views[0]} />
                </Open>
                <h3>{w.title}</h3>
                <p>{details(w)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="close" aria-labelledby="close-title">
          <UpClose />
        </section>

        <section id="line" aria-labelledby="line-title">
          <div className="head">
            <h2 id="line-title">Ten faces, one white line</h2>
            <p>It starts under the nose, dips at the lip and opens out. Every portrait here carries it.</p>
          </div>
          <ul className="faces">
            {works.map((w) => (
              <li key={w.slug}>
                <Open slug={w.slug} label={`Look closer at ${w.title}`}>
                  <Picture view={{ src: `/works/${w.slug}-face.webp`, w: 480, h: 600, alt: `Face from ${w.title}` }} />
                  <span>{w.title}</span>
                </Open>
              </li>
            ))}
          </ul>
        </section>

        <section id="studio" aria-labelledby="studio-title">
          <div className="studio-top">
            <figure>
              <Picture view={by("dream-alive").views[3]} />
              <figcaption>In the studio with <i>Dream Alive</i></figcaption>
            </figure>
            <div>
              <h2 id="studio-title">“Keep peace and love on your top lists.”</h2>
              <p className="lead">
                “We mustn&apos;t agree on some things based on individual differences, but then again, be
                benevolent not only to others but to yourself.”
              </p>
              <p className="small">Okeoghene Ariama, on <i>Faith</i></p>
            </div>
          </div>
          <div className="stages">
            <figure>
              <Picture view={by("regal-stillness-ii").views[3]} />
              <figcaption><i>Regal Stillness ii</i>, the violet going in over ochre</figcaption>
            </figure>
            <figure>
              <Picture view={by("regal-stillness").views[3]} />
              <figcaption><i>Regal Stillness</i>, finished, on its raw canvas</figcaption>
            </figure>
            <figure>
              <Picture view={by("united-in-spirit").views[4]} />
              <figcaption><i>United in Spirit</i>, still taped to the wall</figcaption>
            </figure>
          </div>
        </section>

        <section id="index" aria-labelledby="index-title">
          <div className="head">
            <h2 id="index-title">Index of works</h2>
          </div>
          <ul className="index">
            {works.map((w) => (
              <li key={w.slug}>
                <Open slug={w.slug} label={`${w.title}, ${details(w)}`}>
                  <Picture view={w.views[0]} alt="" />
                  <span className="index-title">{w.title}</span>
                  <span>{w.medium}</span>
                  <span>{w.size ? `${w.size[0]} × ${w.size[1]} cm` : ""}</span>
                  <span>{w.year}</span>
                </Open>
              </li>
            ))}
          </ul>
        </section>

        <section id="enquire" aria-labelledby="enquire-title">
          <div>
            <h2 id="enquire-title">Bring a painting home</h2>
            <p>
              Enquiries go to the artist on Instagram, <a href={`https://www.instagram.com/${instagram}/`}>@{instagram}</a>.
              Write your message here, then paste it into the chat.
            </p>
          </div>
          <Enquire />
        </section>
      </main>

      <footer>
        <Line />
        <p className="sign">Okeoghene Ariama</p>
        <div>
          <p>© 2026 Okeoghene Ariama. All works and images belong to the artist.</p>
          <a href="#top">Back to top</a>
          <a href="https://ojdzn.vercel.app/?ref=ariamaandrew">Site by oj.dzn</a>
        </div>
      </footer>
    </ViewerProvider>
  );
}
