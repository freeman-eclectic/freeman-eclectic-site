import { ProductLanding, productLandingMeta, type ProductLandingSpec } from "~/components/ProductLanding";

const spec: ProductLandingSpec = {
  "path": "/realtor-closing-gifts/",
  "title": "Personalized Realtor Closing Gifts & Client Gifts | Freeman Eclectic Minnesota",
  "description": "Minnesota-made Realtor closing gifts, engraved coasters, personalized wooden signs, ornaments and branded stainless-steel bottle openers. Request a custom quote.",
  "heading": "Personalized Realtor closing gifts",
  "eyebrow": "Client appreciation · A gift they will actually keep",
  "intro": "Mark the moment a new house becomes a home. Freeman Eclectic creates custom closing gifts and client appreciation pieces for real estate professionals, from wooden ornaments and personalized signs to slate coasters and engraved promotional pieces.",
  "image": {
    "src": "/img/first-christmas-new-home-ornament.webp",
    "alt": "Actual house-shaped wooden ornament engraved First Christmas in Our New Home 2026",
    "caption": "Actual finished ornament, celebrating a client's first Christmas in their new home.",
    "w": 240,
    "h": 320
  },
  "gallery": [
    {
      "src": "/img/heyer-family-live-edge-coat-rack-img_0015.webp",
      "alt": "Finished family-name live-edge wooden coat rack",
      "caption": "Family-name coat rack · Styled presentation of an actual engraved piece.",
      "w": 452,
      "h": 172
    },
    {
      "src": "/img/split-rock-lighthouse-slate-coaster-img_5454.webp",
      "alt": "Actual North Shore slate coaster engraved with Split Rock Lighthouse",
      "caption": "Engraved slate · A Minnesota-themed keepsake.",
      "w": 250,
      "h": 172
    },
    {
      "src": "/img/freeman-eclectic-bottle-opener-approved-cabin.webp",
      "alt": "Black credit-card-sized stainless steel bottle opener engraved with Freeman Eclectic branding",
      "caption": "Cabin-scene presentation of our engraved stainless-steel bottle opener.",
      "w": 1200,
      "h": 900
    }
  ],
  "sections": [
    {
      "heading": "Closing-day keepsakes",
      "text": "Ask about a personalized family name sign, engraved cutting board or slate coasters celebrating a favorite local landmark. We can discuss names, dates and a design that fits the recipient."
    },
    {
      "heading": "First Christmas in a new home",
      "text": "A wooden house-shaped ornament makes a thoughtful gift for clients celebrating their first holiday in a new home. Ask about personalization and repeatable orders for your client list."
    },
    {
      "heading": "Branded gifts for real estate teams",
      "text": "Custom stainless-steel credit-card bottle openers, slate coasters and engraved business pieces can carry approved branding, contact details or a QR code. We confirm each layout, quantity and timeline before making the order."
    },
    {
      "heading": "One gift or a small batch",
      "text": "Whether you're celebrating one closing or planning gifts for a team of clients, tell us your budget, quantity and desired delivery date. We'll recommend a suitable product and quote the project before production."
    }
  ],
  "browse": {
    "href": "/for-business/#realtor-christmas-ornaments",
    "label": "See business gift examples"
  },
  "cta": "Request a Realtor gift quote"
};

export function meta() {
  return productLandingMeta(spec);
}

export default function CollectionPage() {
  return <ProductLanding spec={spec} />;
}
