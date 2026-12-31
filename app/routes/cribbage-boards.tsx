import { ProductLanding, productLandingMeta, type ProductLandingSpec } from "~/components/ProductLanding";

const spec: ProductLandingSpec = {
  "path": "/cribbage-boards/",
  "title": "Custom and 3D Carved Cribbage Boards | Freeman Eclectic Minnesota",
  "description": "Personalized hardwood cribbage boards and detailed 3D relief carvings, made in Oak Grove, Minnesota. Wedding, anniversary, cabin and wildlife designs; ask for a custom quote.",
  "heading": "Custom hardwood cribbage boards",
  "eyebrow": "Minnesota-crafted · Personalized and 3D carved",
  "intro": "A cribbage board should be as enjoyable to look at as it is to play. Our round relief-carved boards and personalized hardwood designs bring a favorite scene, family name or meaningful occasion to the game table. Each finished piece is inspected and finished by hand.",
  "image": {
    "src": "/img/black-walnut-loon-cribbage-board-img_2837.webp",
    "alt": "Actual round black walnut cribbage board with a three-dimensional loon relief carving",
    "caption": "Actual finished board · Black walnut, with a loon carved in relief.",
    "w": 400,
    "h": 300
  },
  "gallery": [
    {
      "src": "/img/round-cabin-cribbage-board-img_5143.webp",
      "alt": "Actual round two-tone hardwood cribbage board with a carved log cabin relief",
      "caption": "A Northwoods cabin, carved in relief.",
      "w": 230,
      "h": 200
    },
    {
      "src": "/img/black-walnut-two-fish-cribbage-board-img_2838.webp",
      "alt": "Actual round black walnut cribbage board carved with a leaping fish",
      "caption": "A fish rising from the water, carved in walnut.",
      "w": 230,
      "h": 200
    },
    {
      "src": "/img/round-sailing-ship-cribbage-board-76513823739.webp",
      "alt": "Actual round wooden cribbage board with detailed full-rigged sailing ship carving",
      "caption": "A full-rigged tall ship in three dimensions.",
      "w": 230,
      "h": 200
    },
    {
      "src": "/img/personalized-rf-rectangular-cribbage-board-img_5159.webp",
      "alt": "Actual long rectangular personalized cribbage board with engraved monogram",
      "caption": "An example of a personalized engraved board.",
      "w": 320,
      "h": 166
    },
    {
      "src": "/img/black-walnut-golfer-cribbage-board-img_2944.webp",
      "alt": "Actual round black walnut cribbage board carved with a golfer mid-swing",
      "caption": "Golf-themed walnut relief carving.",
      "w": 230,
      "h": 200
    },
    {
      "src": "/img/black-walnut-three-pheasant-cribbage-board-img_2835.webp",
      "alt": "Actual round walnut cribbage board with three carved pheasants",
      "caption": "Three pheasants carved in black walnut.",
      "w": 230,
      "h": 200
    }
  ],
  "sections": [
    {
      "heading": "3D relief-carved boards",
      "text": "The image is carved into the wood, rather than printed on the surface. Loon, fish, woodland wildlife, golf, cabin and nautical subjects are examples of the detail a relief can bring to a round hardwood board."
    },
    {
      "heading": "Personalized wedding and anniversary gifts",
      "text": "Ask about adding names, a special date, monogram or meaningful artwork for a wedding, anniversary, retirement or family milestone. We confirm the layout with you before engraving."
    },
    {
      "heading": "Choose the style and wood",
      "text": "Our shop works with black walnut, cherry and maple. Ask about a round or traditional straight board, and whether relief carving or laser engraving is the better fit for your particular design and playing needs."
    },
    {
      "heading": "A board for the way you play",
      "text": "Tell us whether you need a traditional layout or a four-player board. Peg tracks, storage and the overall dimensions are confirmed for the selected design, along with the price and lead time."
    }
  ],
  "browse": {
    "href": "/for-your-table/#table-games",
    "label": "Browse all games"
  },
  "cta": "Request a cribbage board quote"
};

export function meta() {
  return productLandingMeta(spec);
}

export default function CollectionPage() {
  return <ProductLanding spec={spec} />;
}
