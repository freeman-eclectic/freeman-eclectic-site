import { ProductPageLinks } from "~/components/ProductLanding";
import { siteMeta } from "~/lib/siteMeta";
import type { Route } from "./+types/home";
import { AshStrip } from "~/components/AshStrip";
import { Band, Bench } from "~/components/Bench";
import { Footer } from "~/components/Footer";
import { AshPlate, Btn, Eyebrow, SlatePlate } from "~/components/Plate";
import { CatRow, MaterialsStrip, OrderSteps, TextLink } from "~/components/Bits";
import { GalleryPhotograph } from "~/components/Lightbox";
import { Print } from "~/components/Print";
import {
  BANDS,
  BUSINESS_CATEGORIES,
  TABLE_CATEGORIES,
  audiencePrints,
  heroPrints,
  pairingPrints,
  placePrints,
  quotePrints,
} from "~/content/home";
import { CORE_PRINCIPLES } from "~/content/about";
import { EMAIL, plainMail } from "~/lib/mail";

export function meta({}: Route.MetaArgs) {
  return siteMeta({
    title: "Freeman Eclectic | Minnesota Crafted Games, Coasters & Custom Gifts",
    description: "Premium carved cribbage boards, wooden family games, Minnesota slate coasters and personalized gifts. Crafted in Oak Grove, Minnesota; shipped nationwide.",
    path: "/",
    image: "/img/social-walnut-loon-cribbage.jpg",
    imageAlt: "Finished Freeman Eclectic black walnut cribbage board with a loon carved in relief",
  });
}

/** Below xl a band is ordinary flow; the wrapper only grids the prints there. */
const flow = "flex flex-col gap-10 md:grid md:grid-cols-2 md:gap-8 xl:block";
const full = "md:col-span-2";

const photographsInPageOrder = [
  heroPrints[1],
  ...heroPrints.filter((_, i) => i !== 1),
  ...audiencePrints,
  ...pairingPrints,
  ...placePrints,
  ...quotePrints,
];

export default function Home() {
  return (
    <Bench photographs={photographsInPageOrder}>
      <AshStrip />

      {/* 2 · the tagline, on the largest slate plate */}
      <Band h={BANDS.hero} className="py-12 xl:h-auto! xl:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4 xl:gap-10">
          <SlatePlate l={20.28} t={330} w={856} rot={-0.5} z={3} className="md:col-span-2 xl:static! xl:col-span-4 xl:w-full! xl:max-w-none! xl:rotate-0! xl:px-12 xl:py-10">
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div>
            <Eyebrow className="mb-6">Games &middot; Gifts &middot; Custom work</Eyebrow>
            <h1 className="engrave m-0 font-serif text-[clamp(2rem,5.3vw,60px)] font-light leading-[1.04] text-ground text-pretty">
              Crafted to bring{" "}
              people together.
            </h1>
            <p className="mt-7 max-w-[620px] text-[19px] leading-[1.62] text-cream-dim">
              Handcrafted cribbage boards and wooden family games for nights away from screens. Engraved slate coasters that start conversations.
              Personalized gifts and awards that preserve memories. Crafted in a small Minnesota
              shop for the people and moments that matter.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Btn href="/for-your-table" variant="amber">
                Browse products
              </Btn>
              <Btn href="/contact#custom-work" variant="cream">
                Request a quote
              </Btn>
              <Btn href="/for-business#wholesale" variant="cream">
                For Retailers
              </Btn>
            </div>
            <p className="mt-6 text-[15px] text-cream-dimmer">
              Or write to{" "}
              <a href={plainMail} className="text-tan hover:text-khaki">
                {EMAIL}
              </a>
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
              <TextLink href="#home-core-principles" tone="khaki">Our core principles</TextLink>
              <TextLink href="#home-customer-reviews" tone="khaki">Customer reviews</TextLink>
              <TextLink href="https://g.page/r/Ceqm_ECuFSqdEAE/review" tone="khaki">Leave a Google review</TextLink>
            </div>
            <ProductPageLinks tone="slate" />
            </div>
            <figure className="m-0 bg-ground p-3 text-ink shadow-print">
              <GalleryPhotograph {...heroPrints[1]} eager />
              <figcaption className="px-2 pt-3 pb-1 font-serif text-sm italic leading-snug">
                Actual finished piece · Black walnut cribbage board with a loon carved in relief.
              </figcaption>
            </figure>
            </div>
          </SlatePlate>
          {heroPrints.filter((_, i) => i !== 1).map((s) => (
            <Print key={s.src} spec={s} className="xl:static! xl:w-full! xl:max-w-none! xl:rotate-0!" />
          ))}
        </div>
      </Band>

      {/* Our company values, visible without navigating away from the homepage. */}
      <Band h={330} className="py-10 xl:h-auto! xl:px-14 xl:py-10">
        <section aria-labelledby="home-core-principles" className="bg-ground p-6 text-ink shadow-print sm:p-8">
          <Eyebrow tone="amber" className="mb-3">Freeman Eclectic</Eyebrow>
          <h2 id="home-core-principles" className="scroll-mt-20 font-serif text-3xl italic">Our five core principles.</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-soft">
            What makes Freeman Eclectic different is not simply what we make, but why and how we make it.
            These five principles guide the pieces that leave our shop.
          </p>
          <ul className="mt-6 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_PRINCIPLES.map(({ title, detail, link, label }) => (
              <li key={title} className="border-t border-line pt-4">
                <h3 className="font-serif text-xl leading-snug text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{detail}</p>
                <TextLink href={link}>{label}</TextLink>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-1">
            <TextLink href="/about#core-principles">More about our standards</TextLink>
            <TextLink href="https://g.page/r/Ceqm_ECuFSqdEAE/review">Leave a Google review</TextLink>
          </div>
        </section>
      </Band>

      {/* Verified public Google reviews; excerpts are dated and linked to their source. */}
      <Band h={330} className="py-6 xl:h-auto! xl:px-14 xl:py-6">
        <section aria-labelledby="home-customer-reviews" className="bg-ground p-6 text-ink shadow-print sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow tone="amber" className="mb-3">Customer feedback</Eyebrow>
              <h2 id="home-customer-reviews" className="scroll-mt-20 font-serif text-3xl italic">What our customers say.</h2>
            </div>
            <div className="sm:text-right">
              <p className="font-serif text-2xl leading-tight text-ink">
                <span aria-hidden="true" className="mr-2 text-amber">★★★★★</span>
                5.0 out of 5
              </p>
              <p className="mt-1 text-sm text-ink-soft">33 Google reviews · Verified December 26, 2026</p>
            </div>
          </div>
          <ul className="mt-6 grid list-none gap-5 p-0 md:grid-cols-3">
            {[
              { quote: "the process was extremely smooth", name: "Mark C.", project: "Custom bottle openers" },
              { quote: "well built and no details were skipped", name: "Dan N.", project: "Custom cribbage board" },
              { quote: "We absolutely LOVE our sign and the beautiful cribbage board you made us!", name: "Google reviewer", project: "Custom sign and cribbage board" },
            ].map(({ quote, name, project }) => (
              <li key={project} className="flex flex-col border-t border-line pt-4">
                <blockquote className="m-0 grow font-serif text-xl leading-snug text-ink">
                  &ldquo;{quote}&rdquo;
                </blockquote>
                <p className="mt-4 text-sm font-semibold text-ink">{name}</p>
                <p className="mt-1 text-sm text-ink-soft">{project}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs text-ink-soft">Selected excerpts from public Google reviews.</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
            <TextLink href="https://www.google.com/maps/place/Freeman+Eclectic/@45.1027374,-93.443087,9z/data=!3m1!4b1!4m6!3m5!1s0x52b3113d13a5c72f:0x9d2a15ae40fca6ea!8m2!3d45.1027374!4d-93.443087!16s%2Fg%2F11xnpyl99t">Read all Google reviews</TextLink>
            <TextLink href="https://g.page/r/Ceqm_ECuFSqdEAE/review">Leave a Google review</TextLink>
          </div>
        </section>
      </Band>

      {/* 3 · the two audiences: business on slate and larger, table on ash */}
      <Band h={BANDS.audiences} className="py-12 xl:py-0">
        <div className={flow}>
          <SlatePlate l={4.44} t={80} w={764} rot={-0.4} z={2} className={full}>
            <Eyebrow className="mb-5">For your business</Eyebrow>
            <h2 className="engrave m-0 font-serif text-[clamp(1.75rem,3.4vw,42px)] font-light leading-[1.12] text-ground">
              Awards, gifts, and wholesale pieces, crafted in Minnesota.
            </h2>
            <p className="mt-5 text-[16.5px] leading-[1.6] text-cream-dim">
              Recognition people keep on the desk. We carve and engrave in wood, slate, glass,
              metal, and acrylic, one piece or a full order with every name different.
            </p>
            <div className="mt-7">
              {BUSINESS_CATEGORIES.map((c, i) => (
                <CatRow key={c} tone="slate" last={i === BUSINESS_CATEGORIES.length - 1}>
                  <span>{c}</span>
                </CatRow>
              ))}
            </div>
            <div className="mt-6">
              <TextLink href="/for-business" tone="khaki">
                See completed business work
              </TextLink>
            </div>
          </SlatePlate>

          <AshPlate l={59.44} t={352} w={520} rot={0.7} z={2} className={full}>
            <Eyebrow tone="amber" className="mb-4">
              For your table
            </Eyebrow>
            <h2 className="m-0 font-serif text-[clamp(1.65rem,3.2vw,40px)] font-light italic leading-[1.1] text-ink">
              Sit down and play.
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-ink-soft">
              Coin Drop, Carbles / Wahoo, Farkle and round cribbage boards with detailed 3D relief carving.
              Our portable maple Horse Race Game (Scratch) measures just 10 × 6 inches and has
              built-in storage on the back for its cards, dice and metal pegs. It is easy to
              bring along for game night or a cabin getaway.
            </p>
            <div className="mt-5">
              {TABLE_CATEGORIES.map((c, i) => (
                <CatRow key={c} tone="ash" last={i === TABLE_CATEGORIES.length - 1}>
                  <span>{c}</span>
                </CatRow>
              ))}
            </div>
            <div className="mt-5">
              <TextLink href="/for-your-table">Browse games, coasters and openers</TextLink>
            </div>
          </AshPlate>

          {audiencePrints.map((s) => (
            <Print key={s.src} spec={s} />
          ))}
        </div>
      </Band>

      {/* 4 · the pairing, and the five materials, engraved on one wide plate */}
      <Band h={BANDS.pairing} className="py-12 xl:py-0">
        <div className={flow}>
          <SlatePlate l={4.44} t={80} w={1312} rot={-0.25} z={1} className={full}>
            <Eyebrow className="mb-5">How the work happens</Eyebrow>
            <h2 className="engrave m-0 font-serif text-[clamp(1.85rem,4.2vw,52px)] font-light leading-[1.12] text-ground">
              Machines get it precise.{" "}
              <br className="hidden md:inline" />
              Hands get it right.
            </h2>
            <p className="mt-6 max-w-[860px] text-lg leading-[1.6] text-cream-dim">
              Modern equipment cuts, carves, and engraves. We sand, fit, and finish by hand, and
              we decide when a piece is done.
            </p>
            <hr className="my-8 h-px border-0 bg-[rgb(246_241_232/0.18)] xl:mt-10 xl:mb-8" />
            <Eyebrow className="mb-4">What we work in</Eyebrow>
            <MaterialsStrip tone="slate" />
          </SlatePlate>
          {pairingPrints.map((s) => (
            <Print key={s.src} spec={s} />
          ))}
        </div>
      </Band>

      {/* 5 · Minnesota, on a plate beside the lake */}
      <Band h={BANDS.place} className="py-12 xl:py-0">
        <div className={flow}>
          <SlatePlate l={51.39} t={150} w={636} rot={0.6} z={2} className={full}>
            <Eyebrow className="mb-5">Where it comes from</Eyebrow>
            <h2 className="engrave m-0 font-serif text-[clamp(1.75rem,3.6vw,44px)] font-light leading-[1.14] text-ground">
              Crafted in Minnesota.{" "}
              <br className="hidden md:inline" />
              We ship nationwide.
            </h2>
            <p className="mt-5 text-[17px] leading-[1.6] text-cream-dim">
              Everything is made in one small Minnesota shop. Lakes, pines, lighthouses,
              and the Boundary Waters show up in the work because that is the country around us.
            </p>
          </SlatePlate>
          {placePrints.map((s) => (
            <Print key={s.src} spec={s} />
          ))}
        </div>
      </Band>

      {/* 6 · request a quote, on ash, with the lead time */}
      <Band h={BANDS.quote} className="py-12 xl:py-0">
        <div className={flow}>
          <AshPlate l={29.17} t={90} w={800} rot={0.5} z={3} className={full}>
            <Eyebrow tone="amber" className="mb-5">
              Start here
            </Eyebrow>
            <h2 className="m-0 font-serif text-[clamp(1.8rem,3.8vw,46px)] font-light leading-[1.12] text-ink">
              Tell us what you have in mind.
            </h2>
            <p className="mt-5 text-lg leading-[1.6] text-ink-soft">
              Tell us what it is for, how many, and when you need it. Most orders ship within a few
              weeks, and we will confirm a date with your quote.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Btn href="/contact#custom-work" variant="ink">
                Request a custom quote
              </Btn>
              <Btn href="/contact#product-inquiries" variant="outline">
                Ask about a product
              </Btn>
            </div>
            <p className="mt-5 text-[15px] text-ink-soft">
              <a href={plainMail}>{EMAIL}</a>
            </p>
            <hr className="mt-9 mb-6 h-px border-0 bg-line" />
            <Eyebrow tone="brass" className="mb-3.5">
              How an order goes
            </Eyebrow>
            <OrderSteps tone="ash" />
          </AshPlate>
          {quotePrints.map((s) => (
            <Print key={s.src} spec={s} />
          ))}
        </div>
      </Band>

      <Footer />
    </Bench>
  );
}
