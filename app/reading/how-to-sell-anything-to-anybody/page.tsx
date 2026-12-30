import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeToggle, Wordmark } from "@/components/portfolio-shell";
import { BothWin, Field, Growth, LookCloser, MirrorAndRoot, Queue, SaleLoop, Teachers, ThrownOut, TryIt } from "./drawings";
import "../reading.css";
import "./chapter.css";

const title = "how to sell anything to anybody, chapter 01 · ramaa";
const description = "notes on chapter 1 of Joe Girard's book: a sale is a loop, not a moment.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: "/reading/how-to-sell-anything-to-anybody" },
  openGraph: { title, description, url: "/reading/how-to-sell-anything-to-anybody", siteName: "ramaa", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

function Part({ title, scene, note, real, children }: { title: string; scene: ReactNode; note?: string; real: string; children: ReactNode }) {
  return (
    <section className="ch-part">
      <h2>{title}</h2>
      <figure className="ch-figure">
        {scene}
        {note && <figcaption>{note}</figcaption>}
      </figure>
      {children}
      <p className="ch-real">
        <strong>in real life.</strong> {real}
      </p>
    </section>
  );
}

const rides = [
  ["a car", "let them drive it"],
  ["a house", "walk them through the model home"],
  ["a suit", "put it on them"],
  ["a kitchen", "cook them a meal in it"],
  ["a vacuum", "throw dirt on the floor, then clean it"],
  ["a mattress", "get them to lie down"],
  ["life insurance", "ask to see the family photos, and leave them on the table"],
];

const keep = [
  ["check who is teaching", "advice from someone who has done the job beats advice that sounds good."],
  ["drop the self-pity", "a bad start is only a start. feeling sorry for yourself keeps you there."],
  ["fix the cause, not the words", "find the wrong belief and where it came from before you replace it."],
  ["run the loop", "begin before you meet them, carry on after they pay."],
  ["plant after every harvest", "each sale should start the next one."],
  ["win the money and the friend", "one without the other does not last."],
  ["find your test drive", "let people feel the thing instead of hearing about it."],
];

export default function ChapterPage() {
  return (
    <div className="rd ch">
      <div className="rd-band">
        <header className="rd-bar">
          <Wordmark />
          <ThemeToggle />
        </header>
        <div className="rd-hero">
          <p className="ch-back">
            <Link href="/reading">all reading</Link>
          </p>
          <h1 className="rd-h1 ch-title">how to sell anything to anybody</h1>
          <p className="rd-text">by Joe Girard, with Stanley H. Brown. chapter 01, the introduction, pages 1 to 9.</p>
        </div>
      </div>

      <main>
        <p className="ch-thesis">
          a sale is not a moment. it is a loop you keep alive, and you can&apos;t keep it alive while you feel sorry for yourself.
        </p>
        <p className="ch-lead">each part below is one idea from the chapter: what he says, drawn, and then what it looks like in real life. for the real life part, picture someone who builds websites for clients.</p>

        <Part
          title="learn from someone who did the job"
          scene={<Teachers />}
          note="one of them wrote about selling. the other one is selling."
          real="before you pay for a course on winning clients, ask the teacher when they last won one."
        >
          <p>
            Girard opens by picking a fight with other sales books. most of their authors, he says, never sold much except the books. they are writers and trainers, so the advice sounds
            fine and still misses something.
          </p>
          <p>
            his own claim is simple. he sold new cars and trucks to ordinary people, one at a time, face to face, every day, because that was how he ate. so the first lesson comes before any
            technique: ask what your teacher has actually done.
          </p>
        </Part>

        <Part
          title="the start doesn't decide the end"
          scene={<ThrownOut />}
          note="school, about 40 jobs, the army. he got thrown out of all of them."
          real="forty rejected applications is a count, not a verdict. fix one thing and send the next."
        >
          <p>
            he says he spent his first 35 years as the world&apos;s biggest loser, and he brings evidence. thrown out of high school. thrown out of about 40 jobs. 97 days in the army. two attempts
            at crime, both failures. then a small business that nearly went bankrupt because he believed the wrong person.
          </p>
          <p>
            he started selling cars in 1963. three years later he had more than doubled his first year. his point is not that failing is good for you. it is that self-pity is the trap, because
            it kills the exact things you need to get out.
          </p>
          <Growth />
        </Part>

        <Part
          title="fix the belief before the words"
          scene={<MirrorAndRoot />}
          note="words cover the weed. finding the root removes it."
          real="if you think you are bad at selling, it probably started with one awkward call. find that call, and look at what really went wrong."
        >
          <p>
            plenty of books hand you a good attitude and tell you to say it to the mirror each morning. Girard thinks that is about as useful as a lucky charm, because you never learn why you
            think the way you do.
          </p>
          <p>
            he works the other way round. find the wrong attitude, find how you got it, and be honest about why you hold on to it. then the better one is yours, and not a line you memorised.
          </p>
        </Part>

        <Part
          title="the sale is a loop"
          scene={<SaleLoop />}
          real="you hand over the finished site and get paid. a month later, ask how it is doing. that message starts the next job."
        >
          <p>
            this is the centre of the chapter. the work begins long before you see the customer and carries on long after they pay. if you think it is over when their tail lights leave the lot,
            you lose sales you never even hear about.
          </p>
        </Part>

        <Part
          title="keep planting"
          scene={<Field />}
          note="something is always being planted, and something is always ready."
          real="each time you finish a project, ask for one introduction. do it in the busy months too, because that is when nobody does."
        >
          <p>
            he compares his system to farming in a place where things grow all year. every sale you harvest, you plant something else. do that long enough and there is no quiet season.
          </p>
        </Part>

        <Part
          title="people who come back are the business"
          scene={<Queue />}
          note="the six in tinted shirts have bought from him before."
          real="write to an old client before you write to ten strangers. they already know you deliver."
        >
          <p>
            once the system was running he stopped waiting for strangers to walk in. every buyer asked for him by name, and about six in every ten had bought from him before.
          </p>
          <p>
            remember that people replace a car every three or four years. if he could bring them back for that, anyone who sells something bought more often has an easier job.
          </p>
        </Part>

        <Part
          title="a good sale has no loser"
          scene={<BothWin />}
          real="the client gets a site that brings in customers. you get paid, and a person who picks up when you call. if only you won, that was your last job there."
        >
          <p>
            he loves selling the way an athlete loves scoring, with one difference: when it goes right, nobody on the other side loses. the buyer wins too.
          </p>
          <p>
            he isn&apos;t soft about the world, though. thousands of people sell the same car, and everyone else wants the same money. customers walk in ready to hustle you because they expect
            you to hustle them. his answer is not to cheat harder. it is to leave with their money and their friendship, because you won&apos;t last with only one.
          </p>
        </Part>

        <Part
          title="find your test drive"
          scene={<TryIt />}
          real="don't describe the website you could build. open a rough one with their name on it, on their own phone."
        >
          <p>
            a car salesman gets you behind the wheel. his claim is that every product has its own version of that. the job is to find the moment where people stop listening and start feeling it.
          </p>
          <dl className="ch-rides">
            {rides.map(([what, how]) => (
              <div key={what}>
                <dt>{what}</dt>
                <dd>{how}</dd>
              </div>
            ))}
          </dl>
        </Part>

        <Part
          title="what to doubt"
          scene={<LookCloser />}
          real="treat it like any advice. try it on three clients, then decide whether you believe it."
        >
          <p>
            this chapter is a sales pitch, and a good one. he builds trust with records and numbers, admits his worst years, then promises that the system will work for you. notice it working on
            you while you read.
          </p>
          <p>
            the guarantee rests on one man&apos;s results. he says he did it all by himself, which is rarely the whole story. and he promises to cover both telling the truth and the value of
            certain kinds of lies. that one deserves an argument when the chapter comes.
          </p>
        </Part>

        <section className="ch-part ch-keep">
          <h2>chapter 01 in one place</h2>
          <ol>
            {keep.map(([name, text], i) => (
              <li key={name}>
                <span className="rd-n">{i + 1}</span>
                <strong>{name}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </section>

        <p className="ch-source">
          these are notes, not the book. you can read the original chapter in the{" "}
          <a href="https://catdir.loc.gov/catdir/enhancements/fy0641/2006271894-s.html" target="_blank" rel="noreferrer">
            sample hosted by the Library of Congress
          </a>
          .
        </p>
      </main>
    </div>
  );
}
