import Image from "next/image";
import Enquire from "@/components/Enquire";
import Line from "@/components/Line";
import { Open, ViewerProvider } from "@/components/Viewer";
import Wall from "@/components/Wall";
import { instagram, works } from "@/works";

const sized = works.filter((w) => w.size);

export default function Home() {
  return (
    <ViewerProvider>
      <a className="skip" href="#works">Skip to the works</a>

      <header className="hero" id="top">
        <nav aria-label="Main">
          <a href="#top" aria-label="Okeoghene Ariama, top of page"><Line /></a>
          <a href="#works">Works</a>
          <a href="#line">The line</a>
          <a href="#studio">Studio</a>
          <a href="#scale">Scale</a>
          <a href="#enquire">Enquire</a>
        </nav>
        <Image
          className="hero-art"
          src="/works/vine-hero.webp"
          width={1080}
          height={1334}
          alt="Vine (The Woman in Blue): a tall woman in a wide-brimmed hat and long blue gown, holding red roses"
          loading="eager"
          fetchPriority="high"
        />
        <div className="hero-text">
          <h1>Okeoghene Ariama</h1>
          <p>“Expression of brush, acrylic, and passion.”</p>
          <p className="small">Painter. Lagos, Nigeria.</p>
        </div>
      </header>

      <main>
        <Wall />

        <section className="faces" id="line" aria-labelledby="line-title">
          <div className="faces-head">
            <Line className="big" />
            <h2 id="line-title">Ten faces, one white line</h2>
            <p>
              It starts under the nose, dips at the lip and opens out. It appears in every portrait here,
              drawn in a stroke or two over dark skin and lit eyes.
            </p>
          </div>
          <ul>
            {works.map((w) => (
              <li key={w.slug}>
                <Open slug={w.slug} label={`Look closer at ${w.title}`}>
                  <Image src={`/works/${w.slug}-face.webp`} width={480} height={600} alt={`Face from ${w.title}`} />
                  <span>{w.title}</span>
                </Open>
              </li>
            ))}
          </ul>
        </section>

        <section className="studio" id="studio" aria-labelledby="studio-title">
          <figure className="portrait">
            <Image src="/works/dream-alive-4.webp" width={1080} height={1164} alt="Okeoghene Ariama, arms folded, in front of the unstretched canvas of Dream Alive" />
            <figcaption>With Dream Alive</figcaption>
          </figure>
          <div className="words">
            <h2 id="studio-title">“Keep peace and love on your top lists.”</h2>
            <p>
              “We mustn&apos;t agree on some things based on individual differences, but then again, be
              benevolent not only to others but to yourself.”
            </p>
            <p className="small">Okeoghene Ariama, on Faith</p>
          </div>
          <div className="stages">
            <figure>
              <Image src="/works/regal-stillness-ii-4.webp" width={1080} height={964} alt="The artist painting the violet ground around the seated figure of Regal Stillness ii" />
              <figcaption>Regal Stillness ii, with the ground half in</figcaption>
            </figure>
            <figure>
              <Image src="/works/regal-stillness-4.webp" width={1080} height={1080} alt="Regal Stillness on its unstretched canvas, brush marks on the raw border" />
              <figcaption>Regal Stillness, before stretching</figcaption>
            </figure>
            <figure>
              <Image src="/works/united-in-spirit-5.webp" width={1080} height={1308} alt="United in Spirit, Bound by Love, taped to a green studio wall" />
              <figcaption>United in Spirit, taped to the wall</figcaption>
            </figure>
          </div>
        </section>

        <section className="scale" id="scale" aria-labelledby="scale-title">
          <h2 id="scale-title">Side by side, to scale</h2>
          <div className="scale-scroll" tabIndex={0} role="group" aria-label="Paintings drawn to scale">
            <ul>
              {sized.map((w) => (
                <li key={w.slug} style={{ "--w": w.size![0], "--h": w.size![1] } as React.CSSProperties}>
                  <Open slug={w.slug} label={`Look closer at ${w.title}`}>
                    <Image src={w.views[0].src} width={w.views[0].w} height={w.views[0].h} alt="" />
                  </Open>
                  <h3>{w.title}</h3>
                  <p>{w.size![0]} × {w.size![1]} cm</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="enquire" id="enquire" aria-labelledby="enquire-title">
          <div>
            <h2 id="enquire-title">Ask about a painting</h2>
            <p>
              Enquiries go to the artist on Instagram, <a href={`https://www.instagram.com/${instagram}/`}>@{instagram}</a>.
              Write your message here, then paste it into the chat.
            </p>
          </div>
          <Enquire />
        </section>
      </main>

      <footer>
        <Line className="big" />
        <p>© 2026 Okeoghene Ariama. All works and images belong to the artist.</p>
        <p><a href="https://ojdzn.vercel.app/?ref=ariamaandrew">Site by oj.dzn</a></p>
      </footer>
    </ViewerProvider>
  );
}
