import { ProductPageLinks } from "~/components/ProductLanding";
import { siteMeta } from "~/lib/siteMeta";
import type { Route } from "./+types/for-business";
import { AshStrip } from "~/components/AshStrip";
import { Band, Bench } from "~/components/Bench";
import { Footer } from "~/components/Footer";
import { AshPlate, Btn, Eyebrow, SlatePlate } from "~/components/Plate";
import { CatRow, MaterialsStrip, TextLink } from "~/components/Bits";
import { Print } from "~/components/Print";
import {
  BANDS,
  CAPABILITIES,
  ORDER_STEPS,
  appreciationPrints,
  awardsPrints,
  giftsPrints,
  materialsPrints,
  openingPrints,
  orderPrints,
  wholesalePrints,
} from "~/content/business";
import { EMAIL, plainMail, retailerMail } from "~/lib/mail";
import { CONTACT_FORM_URL } from "~/lib/contactForm";

export function meta({}: Route.MetaArgs) {
  return siteMeta({
    title: "Custom Engraving, Corporate Gifts & Retailer Inquiries | Freeman Eclectic Minnesota",
    description: "Custom laser engraving, carved awards, Realtor closing gifts and wholesale or consignment inquiries for Minnesota retailers. Ask about a personalized project.",
    path: "/for-business/",
    image: "/img/social-golf-cribbage.jpg",
    imageAlt: "Finished golf-themed walnut cribbage board carved by Freeman Eclectic",
  });
}

/** All business content uses a non-overlapping grid so copy never hides merchandise. */

const photographsInPageOrder = [
  ...openingPrints,
  ...awardsPrints,
  ...appreciationPrints,
  ...giftsPrints,
  ...wholesalePrints,
  ...materialsPrints,
  ...orderPrints,
];

export default function ForBusiness() {
  return (
    <Bench photographs={photographsInPageOrder}>
      <AshStrip />

      {/* Featured Christmas ornaments for realtors: make holiday gifts easy to discover. */}
      <Band h={510} className="py-12 xl:h-auto! xl:py-12">
        <section id="realtor-christmas-ornaments" aria-labelledby="realtor-ornament-heading">
          <SlatePlate className="xl:static! xl:w-full! xl:rotate-0! xl:px-10 xl:py-9">
            <Eyebrow className="mb-4">Christmas ornaments · realtor &amp; client gifts</Eyebrow>
            <h2 id="realtor-ornament-heading" className="engrave font-serif text-[clamp(1.7rem,3vw,38px)] font-light leading-tight text-ground">
              A meaningful Christmas gift for your real estate clients.
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-cream-dim">
              Celebrate a client's first Christmas in their new home with a personalized
              wooden Christmas ornament. A house-shaped keepsake is a thoughtful way for
              realtors to stay connected with families long after closing day.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
              <figure className="m-0 bg-ground p-3 shadow-print">
                <img
                  src="/img/first-christmas-new-home-ornament.webp"
                  alt="Actual Freeman Eclectic wooden house-shaped ornament engraved First Christmas in Our New Home 2026 with snowflakes"
                  width={240}
                  height={320}
                  loading="eager"
                  className="block h-auto w-full"
                />
                <figcaption className="pt-3 text-sm italic text-ink-soft">
                  Our actual First Christmas in Our New Home wooden ornament, 2026.
                </figcaption>
              </figure>
              <div className="grid content-center gap-4">
                <div className="border border-line/40 bg-slate-plate p-5">
                  <h3 className="font-serif text-xl italic text-ground">First Christmas in Our New Home</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-dim">
                    Our house-shaped wooden ornament is engraved with the 2026 date, snowflakes,
                    holiday wording, and a hanging hole. Ask about personalizing ornaments for
                    each recipient or family.
                  </p>
                </div>
                <div className="border border-line/40 bg-slate-plate p-5">
                  <h3 className="font-serif text-xl italic text-ground">Holiday gifts for your client list</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-dim">
                    Ask about repeatable batches for past clients, new homeowners,
                    and brokerage holiday gifting. We can review wording, quantity,
                    personalization, and delivery needs together.
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-cream-dimmer">
              The photo above shows our real finished wooden ornament. Contact us for
              personalization options and a quote; we confirm each order's design, quantity,
              and timeline before production.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <Btn href={CONTACT_FORM_URL} variant="outline">Ask about Christmas ornaments for clients</Btn>
              <a href={plainMail} className="text-sm text-tan hover:text-khaki">{EMAIL}</a>
            </div>
          </SlatePlate>
        </section>
      </Band>

      <Band h={510} className="py-12 xl:h-auto! xl:py-12">
        <section id="promotional-bottle-openers" aria-labelledby="promotional-openers-heading" className="grid grid-cols-1 items-center gap-8 xl:grid-cols-2 xl:gap-10">
          <SlatePlate className="xl:static! xl:w-full! xl:rotate-0! xl:px-10 xl:py-9">
            <Eyebrow className="mb-4">Promotional / business-card bottle openers</Eyebrow>
            <h2 id="promotional-openers-heading" className="engrave font-serif text-[clamp(1.55rem,2.6vw,32px)] font-light leading-tight text-ground">
              A business card your customer will keep.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cream-dim">
              Put your business information on a real, working bottle opener. These flat,
              credit-card-size black stainless-steel openers are useful promotional pieces
              that customers can carry and reach for again, instead of another paper card
              that might end up in the trash.
            </p>
            <p className="mt-4 text-base leading-relaxed text-cream-dim">
              We can engrave your logo and business name, a QR code, phone number, website,
              social-media contact, or a person's name. Choose the details that matter most
              and we will prepare a layout for your approval before engraving.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cream-dimmer">
              For customer giveaways, trade shows, open houses, appreciation gifts,
              and small-business promotions. Ask about quantities and a custom quote.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cream-dimmer">
              Shown alongside is our actual engraved Freeman Eclectic bottle opener.
              Every customer's layout is customized and approved before engraving.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Btn href={CONTACT_FORM_URL} variant="outline">Ask about promotional bottle openers</Btn>
              <a href={plainMail} className="self-center text-sm text-tan hover:text-khaki">{EMAIL}</a>
            </div>
          </SlatePlate>
          <figure className="mx-auto w-full max-w-[680px] bg-ground p-3 shadow-print xl:p-4">
            <img
              src="/img/freeman-eclectic-bottle-opener-approved-cabin.webp"
              alt="Freeman Eclectic engraved black stainless-steel bottle opener presented on a warm wooden cabin table with a Northwoods lake in the background"
              className="block h-auto w-full"
              loading="eager"
              width={1200}
              height={900}
            />
            <figcaption className="pt-3 font-serif text-base italic text-ink-soft">
              Cabin-scene presentation of our Freeman Eclectic engraved stainless-steel bottle opener.
            </figcaption>
          </figure>
        </section>
      </Band>

      {/* 2 · the opening statement, slate plate with prints crowding it */}
      <Band h={BANDS.opening} className="py-12 xl:h-auto! xl:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          <SlatePlate l={20.28} t={70} w={856} rot={-0.5} z={3} className="md:col-span-2 xl:static! xl:col-span-3 xl:w-full! xl:max-w-none! xl:rotate-0! xl:px-10 xl:py-9">
            <Eyebrow className="mb-5">For business</Eyebrow>
            <h1 className="engrave m-0 font-serif text-[clamp(1.75rem,3.4vw,42px)] font-light leading-[1.12] text-ground text-pretty">
              Awards, gifts, and wholesale{" "}
              <br className="hidden md:inline" />
              pieces, crafted in Minnesota.
            </h1>
            <p className="mt-6 max-w-[640px] text-[17px] leading-[1.6] text-cream-dim">
              We put your logo and your wording on pieces carved and engraved in wood, slate,
              glass, metal, and acrylic. You see a mockup and approve it before anything is cut.
            </p>
            <ProductPageLinks group="business" tone="slate" />
            <p className="mt-5 flex flex-wrap items-center gap-x-2 text-sm text-cream-dimmer">
              <TextLink href={CONTACT_FORM_URL} tone="khaki">
                Request a quote
              </TextLink>
              <span className="text-brass" aria-hidden="true">
                &middot;
              </span>
              <a href={plainMail} className="text-tan hover:text-khaki">
                {EMAIL}
              </a>
            </p>
          </SlatePlate>
          {openingPrints.map((s) => (
            <Print key={s.src} spec={s} className="xl:static! xl:w-full! xl:max-w-none! xl:rotate-0!" />
          ))}
        </div>
      </Band>

      {/* 3a · awards and recognition */}
      <Band h={BANDS.awards} className="py-12 xl:h-auto! xl:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          <SlatePlate l={4.44} t={34} w={668} rot={-0.4} z={2} className="md:col-span-2 xl:static! xl:col-span-3 xl:w-full! xl:max-w-none! xl:rotate-0! xl:px-10 xl:py-9">
            <Eyebrow className="mb-4">Awards &amp; recognition</Eyebrow>
            <h2 className="engrave m-0 mb-3.5 font-serif text-[clamp(1.4rem,2.4vw,30px)] font-light leading-[1.15] text-ground">
              Something that stays on the desk.
            </h2>
            <p className="m-0 text-base leading-[1.6] text-cream-dim">
              For years of service, a retirement, a tournament, or the volunteer nobody wants to
              lose. Carved hardwood or engraved slate and glass, sized to sit out instead of going
              in a drawer, with the name, the date, and your logo on the face.
            </p>
            <div className="mt-4">
              <TextLink href={CONTACT_FORM_URL} tone="khaki">
                Request a quote
              </TextLink>
            </div>
          </SlatePlate>
          {awardsPrints.map((s) => (
            <Print key={s.src} spec={s} className="xl:static! xl:w-full! xl:max-w-none! xl:rotate-0!" />
          ))}
        </div>
      </Band>

      {/* 3b · client and employee appreciation */}
      <Band h={BANDS.appreciation} className="py-12 xl:h-auto! xl:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          <SlatePlate l={46.11} t={46} w={700} rot={0.5} z={2} className="md:col-span-2 xl:static! xl:col-span-3 xl:w-full! xl:max-w-none! xl:rotate-0! xl:px-10 xl:py-9">
            <Eyebrow className="mb-4">Client &amp; employee appreciation</Eyebrow>
            <h2 className="engrave m-0 mb-3.5 font-serif text-[clamp(1.4rem,2.4vw,30px)] font-light leading-[1.15] text-ground">
              A thank-you they will actually use.
            </h2>
            <p className="m-0 text-base leading-[1.6] text-cream-dim">
              Slate coasters, engraved glasses and mugs, cutting boards, bottle openers, and
              keychains. They go home and get used. Order one for a closing gift or a work
              anniversary, or enough for the whole crew, with a different name on every piece.
            </p>
            <div className="mt-4">
              <TextLink href={CONTACT_FORM_URL} tone="khaki">
                Request a quote
              </TextLink>
            </div>
          </SlatePlate>
          {appreciationPrints.map((s) => (
            <Print key={s.src} spec={s} className="xl:static! xl:w-full! xl:max-w-none! xl:rotate-0!" />
          ))}
        </div>
      </Band>

      {/* 3c · corporate gifts */}
      <Band h={BANDS.gifts} className="py-12 xl:h-auto! xl:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          <SlatePlate l={4.44} t={34} w={690} rot={-0.35} z={2} className="md:col-span-2 xl:static! xl:col-span-3 xl:w-full! xl:max-w-none! xl:rotate-0! xl:px-10 xl:py-9">
            <Eyebrow className="mb-4">Corporate gifts</Eyebrow>
            <h2 className="engrave m-0 mb-3.5 font-serif text-[clamp(1.4rem,2.4vw,30px)] font-light leading-[1.15] text-ground">
              A gift with the state in it.
            </h2>
            <p className="m-0 text-base leading-[1.6] text-cream-dim">
              Cribbage boards, Farkle sets, and coasters engraved with Split Rock, the lift bridge,
              and the lake country. Send them to clients or hand them out at an event. Your logo can
              go small in the corner and let Minnesota do the talking.
            </p>
            <div className="mt-4">
              <TextLink href={CONTACT_FORM_URL} tone="khaki">
                Request a quote
              </TextLink>
            </div>
          </SlatePlate>
          {giftsPrints.map((s) => (
            <Print key={s.src} spec={s} className="xl:static! xl:w-full! xl:max-w-none! xl:rotate-0!" />
          ))}
        </div>
      </Band>

      {/* 3d · wholesale for retailers */}
      <Band h={BANDS.wholesale} className="py-12 xl:h-auto! xl:py-12">
        <section id="wholesale" aria-labelledby="wholesale-heading" className="scroll-mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 xl:gap-10">
          <SlatePlate className="md:col-span-3 xl:static! xl:w-full! xl:max-w-none! xl:rotate-0! xl:px-10 xl:py-9">
            <Eyebrow className="mb-4">Wholesale for retailers</Eyebrow>
            <h2 id="wholesale-heading" className="engrave m-0 mb-3.5 font-serif text-[clamp(1.4rem,2.4vw,30px)] font-light leading-[1.15] text-ground">
              Minnesota-made pieces for your shop.
            </h2>
            <p className="m-0 max-w-3xl text-base leading-[1.6] text-cream-dim">
              Start with an assortment of North Shore, lake and wildlife slate coasters, scenic stainless-steel
              bottle openers, Coin Drop, Farkle and select premium cribbage boards. For slate,
              we can also engrave a batch with your town or shop name.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-[1.6] text-cream-dim">
              Tell us your shop name, location, and what your customers enjoy. We can discuss a small,
              location-specific starting assortment and replenishment based on what sells.
              Ask about wholesale or consignment, current pricing, lead times, and shipping or delivery.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Btn href={retailerMail} variant="amber">Email a retailer inquiry</Btn>
              <TextLink href={CONTACT_FORM_URL} tone="khaki">Use the inquiry form instead</TextLink>
              <TextLink href="/for-your-table#coaster-theme-browser" tone="khaki">Browse coaster collections</TextLink>
              <TextLink href="/for-your-table#table-bottle-openers" tone="khaki">Browse scenic openers</TextLink>
            </div>
          </SlatePlate>
          {wholesalePrints.map((s) => (
            <Print key={s.src} spec={s} className="xl:static! xl:w-full! xl:max-w-none! xl:rotate-0!" />
          ))}
        </section>
      </Band>

      {/* Promotional opener: a real engraved example and a labeled Freeman Eclectic layout concept. */}
      {/* 4 · materials and capabilities, on one wide slate plate */}
      <Band h={BANDS.materials} className="py-12 xl:h-auto! xl:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          <SlatePlate l={4.44} t={56} w={1312} rot={-0.25} z={1} className="md:col-span-2 xl:static! xl:col-span-3 xl:w-full! xl:max-w-none! xl:rotate-0! xl:px-10 xl:py-9">
            <Eyebrow className="mb-5">Materials and capabilities</Eyebrow>
            <h2 className="engrave m-0 mb-6 font-serif text-[clamp(1.7rem,3.2vw,40px)] font-light leading-[1.1] text-ground">
              Five materials, one shop.
            </h2>
            <MaterialsStrip tone="slate" />
            <hr className="mt-7 mb-6 h-px border-0 bg-[rgb(246_241_232/0.18)]" />
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
              {CAPABILITIES.map((c) => (
                <div key={c.label} className="min-w-0">
                  <Eyebrow className="mb-2 text-[11px]">{c.label}</Eyebrow>
                  <p className="m-0 text-[15px] leading-[1.5] text-cream-dim">{c.copy}</p>
                </div>
              ))}
            </div>
            <hr className="mt-7 mb-5 h-px border-0 bg-[rgb(246_241_232/0.18)]" />
            <p className="m-0 font-serif text-[17px] italic leading-[1.4] text-[#e4dccc]">
              On a large order, the last piece matches the first.
            </p>
          </SlatePlate>
          {materialsPrints.map((s) => (
            <Print key={s.src} spec={s} className="xl:static! xl:w-full! xl:max-w-none! xl:rotate-0!" />
          ))}
        </div>
      </Band>

      {/* 5 · how an order goes, on ash, given room */}
      <Band h={BANDS.order} className="py-12 xl:h-auto! xl:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          <AshPlate l={20.83} t={76} w={1040} rot={0.45} z={3} className="md:col-span-2 xl:static! xl:col-span-3 xl:w-full! xl:max-w-none! xl:rotate-0! xl:px-10 xl:py-9">
            <Eyebrow tone="amber" className="mb-4">
              How an order goes
            </Eyebrow>
            <h2 className="m-0 mb-3.5 font-serif text-[clamp(1.7rem,3.2vw,40px)] font-light leading-[1.1] text-ink">
              Five steps, and a mockup before anything is cut.
            </h2>
            <p className="mt-0 mb-7 max-w-[700px] text-[16.5px] leading-[1.6] text-ink-soft">
              We're communicating with you every step of the way. You will see the design, the
              wording, and the material before we start, and you will hear from us when it ships.
            </p>
            <div>
              {ORDER_STEPS.map((s, i) => (
                <CatRow key={s.n} tone="ash" last={i === ORDER_STEPS.length - 1}>
                  <span className="flex flex-none basis-auto items-baseline gap-4 xl:basis-[300px]">
                    <span className="font-serif text-2xl leading-[1.25] text-brass">{s.n}</span>
                    <span className="font-serif text-2xl leading-[1.25] text-ink">{s.name}</span>
                  </span>
                  <span className="text-[15.5px] leading-[1.5] text-ink-soft">{s.copy}</span>
                </CatRow>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Btn href={CONTACT_FORM_URL} variant="ink">
                Request a quote
              </Btn>
              <a href={plainMail} className="text-[15px] leading-[1.4] text-ink-soft">
                {EMAIL}
              </a>
            </div>
          </AshPlate>
          {orderPrints.map((s) => (
            <Print key={s.src} spec={s} className="xl:static! xl:w-full! xl:max-w-none! xl:rotate-0!" />
          ))}
        </div>
      </Band>

      {/* 6 · lead times, stated once, plainly */}
      <Band h={BANDS.lead} className="py-12 xl:h-auto! xl:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          <SlatePlate l={4.44} t={20} w={1312} rot={0.3} z={1} className="md:col-span-2 xl:static! xl:col-span-3 xl:w-full! xl:max-w-none! xl:rotate-0! xl:px-10 xl:py-9">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-baseline xl:justify-between xl:gap-10">
              <Eyebrow className="flex-none">Lead times</Eyebrow>
              <p className="engrave m-0 font-serif text-[clamp(1.2rem,2vw,26px)] font-light leading-[1.35] text-ground xl:text-right">
                Most orders ship within a few weeks. We will confirm a date with your quote.
              </p>
            </div>
          </SlatePlate>
        </div>
      </Band>

      <Footer />
    </Bench>
  );
}
