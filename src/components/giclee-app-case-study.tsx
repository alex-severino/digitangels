import Link from "next/link";
import { GicleeAppAcademyIndex, GicleeAppCandle } from "@/components/giclee-app-academy";
import { GicleeAppBurst } from "@/components/giclee-app-burst";
import { GicleeAppCompare } from "@/components/giclee-app-compare";
import { GicleeAppHero } from "@/components/giclee-app-hero";
import { PhoneShot } from "@/components/giclee-app-phone";
import { GicleeAppPrototype } from "@/components/giclee-app-prototype";
import { GicleeAppQuiz } from "@/components/giclee-app-quiz";
import { GicleeAppStory } from "@/components/giclee-app-story";
import { academyGroups, appShots, galleryWorks, markColours } from "@/data/giclee-app";
import { gicleeApp } from "@/data/giclee-app";
import styles from "./giclee-app.module.css";

const entries = academyGroups.reduce((sum, group) => sum + group.entries.length, 0);

const counts = [
  { value: String(galleryWorks.length), label: "public-domain works, from the Art Institute of Chicago and The Met" },
  { value: String(entries), label: `Academy entries, in ${academyGroups.length} groups with their own colours` },
  { value: "4", label: "questions, then three picks and a Joker" },
  { value: String(markColours.length), label: "brand colours, and one chosen for every burst" },
];

const journeyShots = [
  { shot: appShots.discover, caption: "01  Begin, or skip" },
  { shot: appShots.question, caption: "02  Why you are here" },
  { shot: appShots.pictures, caption: "03  Pick a wall" },
  { shot: appShots.result, caption: "04  Art Lover, and a Joker" },
  { shot: appShots.picks, caption: "05  The gallery, picked for you" },
];

export function GicleeAppCaseStudy() {
  return (
    <article className={styles.caseStudy}>
      <GicleeAppHero project={gicleeApp} />

      <GicleeAppStory />

      <dl className={styles.counts}>
        {counts.map(({ value, label }) => (
          <div key={label}>
            <dt>{value}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>

      <section id="flow" className={`${styles.section} ${styles.protoSection}`} aria-labelledby="flow-title">
        <div className={styles.lead}>
          <div>
            <p className={styles.eyebrow}>Twenty screens, wired</p>
            <h2 id="flow-title">Tap through it</h2>
          </div>
          <p>
            Every screen from the app, joined the way the app joins them. Works
            and Academy entries rise as sheets, lessons and your profile push in
            from the side, and discovery covers everything until you finish or
            close it. Tap a marked spot on the phone, or jump from the map.
          </p>
        </div>
        <GicleeAppPrototype />
        <p className={styles.note}>
          The map follows you. Hover a screen to see where it leads. Clearing
          your saved works in Settings empties the wall, and finishing the
          questions turns Start here into Picked for you, as in the app.
        </p>
      </section>

      <section id="burst" className={`${styles.section} ${styles.burstSection}`} aria-labelledby="burst-title">
        <div className={styles.lead}>
          <div>
            <p className={styles.eyebrow}>Saving a work</p>
            <h2 id="burst-title">Tap the burst</h2>
          </div>
          <p>
            Saving is the brand starburst, not a heart and not a bookmark. It
            sits on the painting, outlined until you tap it, then it fills and
            turns. Its colour is whichever of the five brand colours stands out
            most against the ground the work is mounted on. Here are all forty
            grounds. Save a few.
          </p>
        </div>
        <GicleeAppBurst />
        <div className={styles.wallPair}>
          <PhoneShot shot={appShots.profile} caption="Violet on the lilies, pink on the wave" />
          <div>
            <h3>Pink on three of forty</h3>
            <p>
              Most grounds are pale paper or warm, mid-toned canvas, and violet
              beats every other brand colour on all of them, even the blue of
              Water Lilies. Three are deeper: the two Japanese prints and Mary
              Cassatt’s The Child’s Bath. There, pink wins. The rule is a contrast ratio, so nobody has to choose a
              colour by hand when the collection grows.
            </p>
            <p>
              The ground is only an average of the image, so the mark also
              carries a thin white or ink halo. It stays legible over whatever
              detail sits beneath it.
            </p>
          </div>
        </div>
      </section>

      <section id="academy" className={`${styles.section} ${styles.academySection}`} aria-labelledby="academy-title">
        <div className={styles.lead}>
          <div>
            <p className={styles.eyebrow}>The Academy</p>
            <h2 id="academy-title">Learn to look</h2>
          </div>
          <p>
            An encyclopaedia you can read without an account. Eighty-four
            entries come from the Getty’s Art &amp; Architecture Thesaurus, and
            five summarise essays and catalogue records from The Met. Each group
            has its own colour, on the filter chips and the shelf headings. Pick
            a group.
          </p>
        </div>
        <GicleeAppAcademyIndex />
        <div className={styles.trio}>
          <PhoneShot shot={appShots.academy} caption="The Academy, with chiaroscuro as the first lesson" />
          <PhoneShot shot={appShots.entry} caption="Impressionism and modern life, from The Met" />
          <PhoneShot shot={appShots.chiaroscuro} caption="One candle, one room, three things to find" />
        </div>
      </section>

      <section className={`${styles.section} ${styles.candleSection}`} aria-labelledby="candle-title">
        <div className={styles.lead}>
          <div>
            <p className={styles.eyebrow}>Lesson 01</p>
            <h2 id="candle-title">Hold the candle</h2>
          </div>
          <p>
            The first lesson stays with Georges de La Tour’s The Penitent
            Magdalen. It asks you to find the candle, follow the lit edge of the
            face, and wait for the skull to appear. Here the room stays dark
            until you bring the light. The three notes are the lesson’s own.
          </p>
        </div>
        <GicleeAppCandle />
      </section>

      <section className={`${styles.section} ${styles.askSection}`} aria-labelledby="ask-title">
        <div className={styles.lead}>
          <div>
            <p className={styles.eyebrow}>Vivian</p>
            <h2 id="ask-title">Ask, then see the source</h2>
          </div>
          <p>
            Vivian is the guide in the middle of the tab bar. When the lesson
            hands her its painting, she starts there. Her answers end with the
            Academy entries they rest on, each with its source. How she finds
            and checks them is{" "}
            <Link href="/projects/giclee-club-vivian">her own case study</Link>.
          </p>
        </div>
        <div className={styles.trio}>
          <PhoneShot shot={appShots.vivian} caption="Three ways to begin, or type your own" />
          <PhoneShot shot={appShots.lesson} caption="Still looking at The Penitent Magdalen" />
          <PhoneShot shot={appShots.reply} caption="The reply, and the entries underneath it" />
        </div>
        <ul className={styles.sources} aria-label="Sources under the reply">
          <li>Impressionist (style) <small>Getty AAT</small></li>
          <li>After Impressionism <small>The Met · Art history</small></li>
          <li>Post-Impressionist <small>Getty AAT</small></li>
          <li>Neo-Impressionist <small>Getty AAT</small></li>
        </ul>
      </section>

      <section id="discover" className={`${styles.section} ${styles.discoverSection}`} aria-labelledby="discover-title">
        <div className={styles.lead}>
          <div>
            <p className={styles.eyebrow}>Discovery</p>
            <h2 id="discover-title">Four questions</h2>
          </div>
          <p>
            No wrong answers. One question is three paintings: which would you
            live with. At the end, a way of looking, three picks, and a Joker
            chosen to take you somewhere you did not ask for. This is the real
            set, with the real weights. Take it.
          </p>
        </div>
        <GicleeAppQuiz />
        <ol className={styles.strip} aria-label="Discovery in the app">
          {journeyShots.map(({ shot, caption }) => (
            <li key={shot.id}>
              <PhoneShot shot={shot} caption={caption} />
            </li>
          ))}
        </ol>
        <div className={styles.after}>
          <GicleeAppCompare before={appShots.gallery} after={appShots.picks} beforeLabel="Start here" afterLabel="Picked for you" />
          <div className={styles.afterCopy}>
            <h3>Start here becomes picked for you</h3>
            <p>
              Before the questions, the front of the gallery is a place to begin:
              Water Lilies, one of four. Afterwards it is your four works, with
              the Joker in the row and the name of your way of looking beside
              the heading. Drag the seam to see both.
            </p>
            <p>
              The profile keeps both too: the wall you saved yourself, and the
              picks the questions made, with a way to take them again.
            </p>
          </div>
          <PhoneShot shot={appShots.profilePicks} caption="The picks stay on your profile, under the wall" />
        </div>
      </section>

      <section className={`${styles.section} ${styles.quietSection}`} aria-labelledby="quiet-title">
        <div className={styles.lead}>
          <div>
            <p className={styles.eyebrow}>Empty states</p>
            <h2 id="quiet-title">The quiet screens</h2>
          </div>
          <p>
            Nothing found, nothing saved, nothing started. Each one says so in
            a sentence and offers the next step: another search, the gallery,
            or the four questions.
          </p>
        </div>
        <div className={styles.trio}>
          <PhoneShot shot={appShots.empty} caption="No matches, and what to try instead" />
          <PhoneShot shot={appShots.profileEmpty} caption="An empty wall explains the burst" />
          <PhoneShot shot={appShots.settings} caption="Settings, before the questions" />
        </div>
      </section>

      <nav className={styles.related} aria-label="More Giclée Club case studies">
        <p>More Giclée Club</p>
        <Link href="/projects/giclee-club-vivian">
          <span>Vivian AI</span>
          <small>The guide’s tools, sources and evaluation</small>
        </Link>
        <Link href="/projects/giclee-club-preflight">
          <span>AI Preflight Engine</span>
          <small>The agent that checks an artwork file before print</small>
        </Link>
        <Link href="/projects/giclee-club">
          <span>Brand and Product</span>
          <small>The identity from the print test sheet, and the website</small>
        </Link>
      </nav>
    </article>
  );
}
