import { ProductLanding, productLandingMeta, type ProductLandingSpec } from "~/components/ProductLanding";

const spec: ProductLandingSpec = {
  "path": "/slate-coasters/",
  "title": "Minnesota Engraved Slate Coasters & Personalized Gifts | Freeman Eclectic",
  "description": "Discover engraved slate coasters featuring Minnesota lakes, North Shore, wildlife, coffee humor and custom pet or business designs. Crafted in Oak Grove, MN.",
  "heading": "Minnesota engraved slate coasters",
  "eyebrow": "Natural slate · Northwoods designs and conversation pieces",
  "intro": "From the quiet shoreline of a Minnesota lake to a favorite coffee saying, our engraved natural slate coasters capture the places and moments we love. Browse designs for a cabin, home, gift, or personalized order.",
  "image": {
    "src": "/img/split-rock-lighthouse-slate-coaster-img_5454.webp",
    "alt": "Actual engraved natural slate coaster featuring Split Rock Lighthouse on the Lake Superior cliff",
    "caption": "North Shore slate coaster · Split Rock Lighthouse.",
    "w": 250,
    "h": 172
  },
  "gallery": [
    {
      "src": "/img/starry-north-shore-slate-coaster-img_5286.webp",
      "alt": "Actual engraved slate coaster showing Ely Stars Over the Bay in a cabin setting",
      "caption": "Ely Stars Over the Bay · Actual Engraved Coaster.",
      "w": 140,
      "h": 140
    },
    {
      "src": "/img/aitkin-lake-slate-coaster-img_5501.webp",
      "alt": "Actual slate coaster engraved with Aitkin Lake name and lake scenery",
      "caption": "Aitkin Lake, engraved in slate.",
      "w": 270,
      "h": 180
    },
    {
      "src": "/img/coffee-is-like-duct-tape-slate-coaster-img_5631.webp",
      "alt": "Actual slate coaster engraved Coffee is like duct tape, it fixes everything",
      "caption": "Coffee humor on slate.",
      "w": 260,
      "h": 140
    },
    {
      "src": "/img/cabin-loon-slate-coaster-img_5407.webp",
      "alt": "Actual slate coaster with cabin, dock and loon",
      "caption": "A cabin, a dock and a loon.",
      "w": 230,
      "h": 120
    },
    {
      "src": "/img/highland-cow-portrait-slate-coaster-img_5543.webp",
      "alt": "Actual slate coaster with engraved Highland cow portrait",
      "caption": "Highland cow portrait.",
      "w": 230,
      "h": 175
    },
    {
      "src": "/img/largemouth-bass-slate-coaster-img_5477.webp",
      "alt": "Actual slate coaster engraved with largemouth bass underwater",
      "caption": "Largemouth bass, engraved in slate.",
      "w": 240,
      "h": 180
    }
  ],
  "sections": [
    {
      "heading": "Minnesota lakes and North Shore",
      "text": "Our collection celebrates Minnesota lake country, the Boundary Waters, familiar landmarks, loons and cabins. Look for a favorite place or ask about a town- or lake-specific design."
    },
    {
      "heading": "Coffee, pets and wildlife",
      "text": "Choose a conversation piece with lighthearted humor, a favorite animal or a memorable outdoor scene. The collection browser is searchable by design name, subject and location."
    },
    {
      "heading": "Personalized photo coasters",
      "text": "Have a favorite pet photograph or a business logo? Ask us about preparing it for engraving. The quality of the supplied image and the slate's natural texture affect the finished result."
    },
    {
      "heading": "See what is actually engraved",
      "text": "We distinguish photographs of finished engraved coasters from digital slate design previews in our catalog. Natural slate edges and engraving contrast vary, so no two finished pieces are exactly alike."
    }
  ],
  "browse": {
    "href": "/for-your-table/#coaster-theme-browser",
    "label": "Search all coaster designs"
  },
  "cta": "Ask about slate coasters"
};

export function meta() {
  return productLandingMeta(spec);
}

export default function CollectionPage() {
  return <ProductLanding spec={spec} />;
}
