import { AshStrip } from "~/components/AshStrip";
import { Band, Bench } from "~/components/Bench";
import { Footer } from "~/components/Footer";
import { Btn, Eyebrow } from "~/components/Plate";
import { SiteLink, TextLink } from "~/components/Bits";
import { GalleryPhotograph, type LightboxItem } from "~/components/Lightbox";
import { CONTACT_FORM_URL } from "~/lib/contactForm";
import { EMAIL, plainMail } from "~/lib/mail";
import { siteMeta } from "~/lib/siteMeta";

export const PRODUCT_PAGES = [
  { href: "/cribbage-boards/", label: "Custom cribbage boards" },
  { href: "/slate-coasters/", label: "Engraved slate coasters" },
  { href: "/wooden-games/", label: "Wooden family games" },
  { href: "/custom-signs/", label: "Custom wooden signs" },
  { href: "/realtor-closing-gifts/", label: "Realtor closing gifts" },
] as const;

export function ProductPageLinks({ current, group = "all", tone = "ash" }: {
  current?: string;
  group?: "all" | "table" | "business";
  tone?: "ash" | "slate";
}) {
  const links = PRODUCT_PAGES.filter(({ href }, i) =>
    href !== current && (group === "all" || (group === "table" ? i < 3 : i >= 3))
  );
  return (
    <nav aria-label="Product collections" className="mt-6 border-t border-line/30 pt-4">
      <p className="m-0 text-sm font-semibold">Explore our collections</p>
      <ul className="mt-2 flex list-none flex-wrap gap-x-5 gap-y-1 p-0">
        {links.map(({ href, label }) => (
          <li key={href}>
            <SiteLink href={href} className={`inline-flex min-h-11 items-center text-sm font-semibold underline decoration-current/40 underline-offset-4 ${tone === "slate" ? "text-tan hover:text-khaki" : "text-ink hover:text-amber-deep"}`}>
              {label}
            </SiteLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export type ProductLandingSpec = {
  path: string;
  title: string;
  description: string;
  heading: string;
  eyebrow: string;
  intro: string;
  image: LightboxItem & { caption: string };
  gallery: (LightboxItem & { caption: string })[];
  sections: { heading: string; text: string }[];
  browse: { href: string; label: string };
  cta: string;
};

export function productLandingMeta(spec: ProductLandingSpec) {
  // Collection photographs do not all share the 960x960 social-card dimensions.
  // Leave those two optional metadata fields unset, rather than misstate the size.
  return siteMeta({
    title: spec.title,
    description: spec.description,
    path: spec.path,
    image: spec.image.src,
    imageAlt: spec.image.alt,
  }).filter((tag) => !("property" in tag && (
    tag.property === "og:image:width" || tag.property === "og:image:height"
  )));
}

export function ProductLanding({ spec }: { spec: ProductLandingSpec }) {
  return (
    <Bench photographs={[spec.image, ...spec.gallery]}>
      <AshStrip />
      <main>
        <Band h={620} className="py-8 md:py-12 xl:h-auto! xl:px-14 xl:py-12">
          <div className="grid items-center gap-6 bg-slate-plate p-6 text-ground shadow-plate md:p-10 lg:grid-cols-2 lg:gap-10">
            <div>
              <Eyebrow className="mb-4">{spec.eyebrow}</Eyebrow>
              <h1 className="engrave m-0 font-serif text-[clamp(2rem,4vw,44px)] font-light leading-tight text-ground">
                {spec.heading}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-cream-dim">{spec.intro}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Btn href={CONTACT_FORM_URL} variant="amber">{spec.cta}</Btn>
                <Btn href={spec.browse.href} variant="cream">{spec.browse.label}</Btn>
              </div>
              <p className="mt-4 text-sm text-cream-dimmer">
                Crafted in Oak Grove, Minnesota. We ship nationwide.
              </p>
            </div>
            <figure className="m-0 bg-ground p-3 text-ink shadow-print">
              <GalleryPhotograph {...spec.image} eager />
              <figcaption className="px-2 pt-3 font-serif text-sm italic leading-snug">{spec.image.caption}</figcaption>
            </figure>
          </div>
        </Band>
        <Band h={400} className="py-6 xl:h-auto! xl:px-14 xl:py-6">
          <div className="grid gap-6 bg-ground p-6 text-ink shadow-print md:grid-cols-2 md:p-9">
            {spec.sections.map(({ heading, text }) => (
              <section key={heading} className="border-t border-line pt-4">
                <h2 className="m-0 font-serif text-2xl italic leading-snug">{heading}</h2>
                <p className="mt-3 leading-relaxed text-ink-soft">{text}</p>
              </section>
            ))}
          </div>
        </Band>
        {spec.gallery.length > 0 && (
          <Band h={500} className="py-8 xl:h-auto! xl:px-14 xl:py-10">
            <h2 className="on-wood mb-5 font-serif text-3xl italic text-ground">Examples from our shop</h2>
            <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {spec.gallery.map((picture) => (
                <figure key={picture.src} className="m-0 bg-ground p-3 text-ink shadow-print">
                  <GalleryPhotograph {...picture} />
                  <figcaption className="px-1 pt-3 font-serif text-sm italic leading-snug">{picture.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Band>
        )}
        <Band h={360} className="py-8 xl:h-auto! xl:px-14 xl:py-10">
          <section className="bg-ground-deep p-6 text-ink shadow-print md:p-9">
            <Eyebrow tone="amber" className="mb-3">Made with intention</Eyebrow>
            <h2 className="m-0 font-serif text-3xl italic">Let's make something worth keeping.</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-ink-soft">
              Tell us what you have in mind, the quantity and when you need it. We'll confirm the material, design, availability, price and timing with you before starting. Custom designs receive a proof for approval.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <Btn href={CONTACT_FORM_URL} variant="ink">{spec.cta}</Btn>
              <a href={plainMail} className="text-sm underline">{EMAIL}</a>
              <TextLink href="/about#core-principles">Our core principles</TextLink>
            </div>
            <ProductPageLinks current={spec.path} />
          </section>
        </Band>
      </main>
      <Footer />
    </Bench>
  );
}
