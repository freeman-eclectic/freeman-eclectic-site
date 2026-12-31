import { ProductLanding, productLandingMeta, type ProductLandingSpec } from "~/components/ProductLanding";

const spec: ProductLandingSpec = {
  "path": "/custom-signs/",
  "title": "Custom Wooden Signs & Personalized Carved Name Signs | Freeman Eclectic Minnesota",
  "description": "Custom carved and engraved wooden signs, family-name pieces and coat racks made in Oak Grove, Minnesota. Ask about hardwood, 3D relief, V-carving or laser engraving.",
  "heading": "Custom carved and engraved wooden signs",
  "eyebrow": "Solid wood · Names, memories and meaningful places",
  "intro": "A family name, a cabin name or a meaningful message can become a piece you keep for years. We work with the wood grain, lettering and artwork to create a distinctive sign suited to the place it will be displayed.",
  "image": {
    "src": "/img/heyer-family-live-edge-coat-rack-img_0015.webp",
    "alt": "Finished live-edge family-name wooden coat rack with carved cross and five hooks",
    "caption": "Finished family-name coat rack · Styled presentation of an actual engraved piece.",
    "w": 452,
    "h": 172
  },
  "gallery": [],
  "sections": [
    {
      "heading": "Family name and cabin signs",
      "text": "Ask about designing a hardwood name sign, cabin sign, or personalized coat rack. We'll confirm the dimensions, wording, mounting needs and wood species for your project."
    },
    {
      "heading": "Three ways to engrave or carve",
      "text": "Detailed 3D relief carving creates depth and sculpted forms. V-carving gives lettering crisp edges. Laser engraving is an alternative for fine lines and detailed text. We'll recommend the technique that suits the artwork, space and material."
    },
    {
      "heading": "Materials and finish",
      "text": "Cherry, maple and walnut are among the hardwoods we work with. Natural grain and color influence the finished appearance. Tell us whether the sign is planned for indoors or outside so the material and finish can be discussed before quoting."
    },
    {
      "heading": "Custom business and recognition pieces",
      "text": "Ask about personalized signs for a business, organization, award or retirement. We agree on the wording and artwork with you, prepare a proof, and confirm the price and delivery schedule before production."
    }
  ],
  "browse": {
    "href": "/for-business/",
    "label": "See custom business work"
  },
  "cta": "Request a custom sign quote"
};

export function meta() {
  return productLandingMeta(spec);
}

export default function CollectionPage() {
  return <ProductLanding spec={spec} />;
}
