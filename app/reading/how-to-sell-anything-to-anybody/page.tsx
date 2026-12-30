import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle, Wordmark } from "@/components/portfolio-shell";
import { BothWin, Field, Growth, LookCloser, MirrorAndRoot, Queue, SaleLoop, Teachers, ThrownOut, TryIt } from "./drawings";
import "../reading.css";
import "./chapter.css";

const title = "how to sell anything to anybody, chapter 01 · ramaa";
const description = "chapter 1 of Joe Girard's book, retold with drawings.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: "/reading/how-to-sell-anything-to-anybody" },
  openGraph: { title, description, url: "/reading/how-to-sell-anything-to-anybody", siteName: "ramaa", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function ChapterPage() {
  return (
    <div className="rd ch">
      <header className="rd-bar">
        <Wordmark />
        <ThemeToggle />
      </header>

      <main>
        <div className="ch-head">
          <Link href="/reading">all reading</Link>
          <h1>How to sell anything to anybody</h1>
          <p>Chapter one of Joe Girard&apos;s book, retold. The original was written with Stanley H. Brown and came out in 1977.</p>
        </div>

        <section>
          <p className="ch-first"> In 1963 a man who had failed at nearly everything he had tried got a job selling Chevrolets near Detroit. By his own count he had already been thrown out of about forty others.
          </p>
          <p> Three years later he was selling more cars and trucks at retail than anyone else in the world, and he went on doing it year after year. His name was Joe Girard, and in the first nine pages of his book he mostly wants you to know why you should believe a word he says.
          </p>
          <p> It&apos;s a loud opening. He boasts, he picks fights, he makes promises. Underneath the noise, though, almost everything he teaches later is already here in a small form, and it is worth going through slowly.
          </p>
        </section>

        <section>
          <h2>Who is doing the teaching</h2>
          <p> He starts with the other books on the shelf. You have probably read a few of them, he says, and they sounded fine. They may even have helped a little. But something felt off, and he thinks he knows what it was. Most of the people who wrote them never sold very much, apart from the books.
          </p>
          <Teachers />
          <p> He isn&apos;t cruel about it. They have to make a living too. His complaint is that they were never out there on an ordinary Tuesday, needing a sale in order to buy dinner. He was. He sold new cars one at a time, standing in front of one person, to the same sort of people you and I would be selling to.
          </p>
          <p> You can carry this well beyond selling. Before taking advice, it helps to ask when the person giving it last did the thing themselves. If someone offers to teach you how to find clients, ask about the last client they found. A good teacher will enjoy the question.
          </p>
        </section>

        <section>
          <h2>Thirty-five bad years</h2>
          <p> Then he tells you about his life before the cars, and he doesn&apos;t tidy it up. He was thrown out of high school. He lost job after job. The army kept him for ninety-seven days. He tried being a crook, twice, and was no good at that either: the first attempt got him a frightening night in juvenile detention, and the second fell apart for lack of evidence.
          </p>
          <ThrownOut />
          <p> When he finally had a small business that brought in steady money, he tried to make it bigger, trusted a man he had no reason to trust, and ended up owing more than he had ever seen in one place.
          </p>
          <p> You start to feel sorry for him, and he knows it. He says he felt sorry for himself as well, for years, and that this was the real trouble. Self-pity is comfortable. It gives you a reason for everything that has gone wrong, and it asks for nothing in return, so you can live inside it for a very long time. Meanwhile it eats the energy you would need to climb out.
          </p>
          <p>Here is what happened once he stopped. These are the vehicles he sold in his first year, and then in his fourth.</p>
          <Growth />
          <p> The forty jobs were still behind him in 1966, exactly as they had been in 1963. He had stopped using them as an excuse.
          </p>
        </section>

        <section>
          <h2>The man in the mirror</h2>
          <p> A lot of sales advice comes down to talking to yourself. Stand in front of the mirror every morning, say that you are a winner, and keep saying it until it takes. Girard has no patience for this. He puts it in the same drawer as rubbing a rabbit&apos;s foot.
          </p>
          <MirrorAndRoot />
          <p> His objection is a practical one. If you believe something unhelpful about yourself, you picked that belief up somewhere, and you have some reason for holding on to it. Saying a nicer sentence over the top leaves all of that where it was. So he works from the other end. Find the belief first. Then try to remember where it came from, and then ask, as honestly as you can manage, what it has been doing for you.
          </p>
          <p> Say you&apos;re convinced that you are bad at selling. Go back far enough and there may be one phone call at the bottom of it, one afternoon when somebody was short with you and you decided this wasn&apos;t for people like you. Looked at now, it was one phone call. Perhaps the other person was having a bad day. Perhaps you hadn&apos;t prepared. You can do something about either of those.
          </p>
          <p>He is clear that nobody can do this part for you, and that everything else in the book rests on it.</p>
        </section>

        <section>
          <h2>After the tail lights</h2>
          <p> Car salesmen have a saying that the sale is over when you see the customer&apos;s tail lights. The papers are signed, the money is in, the car turns out of the lot and you go back inside. Girard thinks this one idea has cost people more sales than they will ever know about.
          </p>
          <SaleLoop />
          <p> For him the sale begins long before he meets anyone, in all the small work that leads a person to walk in and ask for him. It carries on through the talk and the test drive and the signature. Then the car leaves, and he keeps going, because in three or four years that same person will need another car, and they will either think of Joe or they won&apos;t.
          </p>
          <p> If you make things for clients, you know the moment he means. The work is delivered, the invoice is paid, and it feels natural to close the folder. A month later you could write and ask how it&apos;s going, whether anything broke, whether people are using it. It takes five minutes. Very few people do it, and it is remembered.
          </p>
        </section>

        <section>
          <h2>A country where things always grow</h2>
          <p> The best picture in the chapter is a farm. He asks you to imagine a country with no winter, where something is always coming up out of the ground. You plant all the time, so you harvest all the time, and each time you bring something in you put something new in its place.
          </p>
          <Field />
          <p> Most of us work in seasons without meaning to. When things are slow we write to everyone we know. Then the work arrives, we get busy, and the writing stops, and some months later we look up and wonder where everybody went. The quiet spell was planted back when we were too busy to plant anything else.
          </p>
          <p> What he is asking for is small and a little dull. Do a bit of it every day, above all on the days when you don&apos;t need to. His own numbers kept rising through recessions and layoffs and long strikes, and he says that the worse things got, the harder he thought about how he worked.
          </p>
        </section>

        <section>
          <h2>Ask for Joe</h2>
          <p> In a showroom, the people who wander in off the street are shared out among the salesmen, and most salesmen live on them. Once his system was running, Girard stopped taking his turn. He had no need to. Everyone he sold to had come in and asked for him by name, and out of every ten, about six had bought from him before. In the drawing they are the five in pink, and the one waving at the front.
          </p>
          <Queue />
          <p> Six in ten would be a good number for a bakery. He managed it with cars, which people buy every three or four years. If you sell something people want more often than that, he says, you have an easier job than he did.
          </p>
          <p> It changes where you look on a slow morning. The usual instinct is to go and find strangers, when there is probably somebody who was happy with your work two years ago and hasn&apos;t heard from you since.
          </p>
        </section>

        <section>
          <h2>Nobody has to lose</h2>
          <p> He loves selling the way a ballplayer loves a home run, and he says so plainly. But a home run is bad news for the pitcher. When a sale goes well there is no pitcher. One person goes home with the money and the other goes home with a car they wanted, and both of them had a good day.
          </p>
          <BothWin />
          <p> He doesn&apos;t pretend the world is gentle. Thousands of other people were selling that very same Chevrolet, and thousands more wanted the same money for a sofa or a holiday or a swimming pool. The customer who comes through the door is often ready for a fight. He means no harm by it. Somewhere along the way he learned to expect a cheat, and today that's you.
          </p>
          <p> You could answer that by being sharper than he is. Girard would rather you sent him home as a friend, and he has a hard-headed reason for it, which is that a business living on money alone runs out of people.
          </p>
        </section>

        <section>
          <h2>Let them drive it</h2>
          <p> Near the end he gives away one piece of the craft. You can describe a car all afternoon, but the thing that sells it is ten minutes behind the wheel. He believes everything has its own version of those ten minutes, and that your job is to find it.
          </p>
          <TryIt />
          <p> If you sell houses, walk them through the model home. If you sell suits, get the jacket onto their shoulders. Somebody selling kitchens can cook a meal in one, and a mattress only makes sense lying down. The old door-to-door vacuum men used to throw dirt on your carpet and then clean it up while you watched.
          </p>
          <p> Life insurance is the hard case, since nobody can try it out. So the salesman asks about the family, and the photographs come out of the wallet, and he leaves them lying on the table while he talks. It&apos;s clever, and a little uncomfortable to read, and it probably works.
          </p>
          <p> If you build websites, you might open a rough one with their name already at the top and hand them your phone. They will stop asking what it costs for a moment and start scrolling.
          </p>
        </section>

        <section>
          <h2>A few doubts</h2>
          <p> All of this comes from a man who sold for a living, and the chapter is itself a sale. He shows you his numbers, then his scars, then he guarantees that it will work for you too. You can enjoy how well it is done and still keep a hand on your wallet.
          </p>
          <LookCloser />
          <p> The guarantee rests on one life, in one trade, in one city. He says he did it all by himself, and that is seldom the whole of anyone&apos;s story. He also promises, in passing, to explain the importance of telling the truth and the value of certain kinds of lies. I would like to hear him out on that before I nod along.
          </p>
          <p>Still, very little here needs faith. Most of it can be tried in a week, on three people, for the price of a few messages.</p>
        </section>

        <section className="ch-keep">
          <h2>The whole chapter on one page</h2>
          <ol>
            <li>Learn from people who have done the work themselves, and recently.</li>
            <li>A bad start is only where you started. Feeling sorry for yourself is what keeps you there.</li>
            <li>Before you change what you say to yourself, find out where the old belief came from.</li>
            <li>Begin before you meet the customer, and keep going after they have paid.</li>
            <li>Plant something every day, especially on the busy ones.</li>
            <li>Look after the people who already bought from you. They are most of your future.</li>
            <li>Send people home with a good deal and a good feeling about you.</li>
            <li>Find the ten minutes that let them feel the thing for themselves.</li>
          </ol>
        </section>

        <p className="ch-source">
          This is a retelling, and the examples about clients and websites are not from the book. You can read Girard&apos;s own first chapter in the{" "}
          <a href="https://catdir.loc.gov/catdir/enhancements/fy0641/2006271894-s.html" target="_blank" rel="noreferrer"> sample kept by the Library of Congress
          </a>
          .
        </p>
      </main>
    </div>
  );
}
