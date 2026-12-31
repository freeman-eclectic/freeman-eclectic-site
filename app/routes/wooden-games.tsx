import { ProductLanding, productLandingMeta, type ProductLandingSpec } from "~/components/ProductLanding";

const spec: ProductLandingSpec = {
  "path": "/wooden-games/",
  "title": "Wooden Family Games, Farkle & Carbles | Freeman Eclectic Minnesota",
  "description": "Minnesota-crafted wooden family games: Coin Drop, Farkle, Carbles / Wahoo, Horse Race Scratch, Sticks and cribbage. Discover games for the cabin and family table.",
  "heading": "Wooden family games for the table",
  "eyebrow": "Family game night · Made to gather around",
  "intro": "The best games get played again and again. Freeman Eclectic crafts wooden games in Minnesota for family gatherings, cabin weekends and evenings away from screens. Browse our established game designs and ask about personalization or availability.",
  "image": {
    "src": "/img/wooden-farkle-scoring-tray-img_4049.webp",
    "alt": "Actual wood Farkle game board with engraved scoring table and rules",
    "caption": "Farkle · Scoring information engraved right into the wood.",
    "w": 240,
    "h": 180
  },
  "gallery": [
    {
      "src": "/img/wooden-coin-drop-game-set-img_4042.webp",
      "alt": "Actual wooden Coin Drop tabletop dice game set",
      "caption": "Coin Drop · A compact wooden dice game.",
      "w": 230,
      "h": 190
    },
    {
      "src": "/img/round-wooden-marble-game-board-img_4051.webp",
      "alt": "Actual round Carbles and Wahoo wooden game board with colored marbles",
      "caption": "Carbles / Wahoo · A round wooden marble game.",
      "w": 210,
      "h": 140
    },
    {
      "src": "/img/horse-race-scratch-maple-front.webp",
      "alt": "Actual portable maple Horse Race Game Scratch with track and finish line",
      "caption": "Horse Race Game (Scratch) · Compact maple game board.",
      "w": 230,
      "h": 300
    },
    {
      "src": "/img/horse-race-scratch-maple-back.webp",
      "alt": "Actual reverse of maple Horse Race Scratch game with storage for game pieces",
      "caption": "Horse Race Game · Storage on the back.",
      "w": 230,
      "h": 300
    },
    {
      "src": "/img/sticks-wooden-contract-tile-game-set-img_3877.webp",
      "alt": "Actual wooden Sticks game with engraved contract tiles",
      "caption": "Sticks · An engraved wooden game for gathering together.",
      "w": 230,
      "h": 180
    },
    {
      "src": "/img/wooden-playing-card-holder-img_4040.webp",
      "alt": "Actual wooden playing card holder displaying playing cards",
      "caption": "A card holder, cut to keep a full hand standing.",
      "w": 240,
      "h": 176
    }
  ],
  "sections": [
    {
      "heading": "Dice and marble games",
      "text": "Farkle has its scoring table engraved on the tray. Coin Drop is compact, and Carbles / Wahoo uses a round wooden board and colored marbles. Ask about the current designs and what is included with each game."
    },
    {
      "heading": "Travel-sized and cabin games",
      "text": "Our portable 10 × 6-inch maple Horse Race Game, also called Scratch, stores its cards, dice and metal pegs in the back. It is designed to go along for a cabin weekend or a family gathering."
    },
    {
      "heading": "Card games and accessories",
      "text": "Sticks and Frustration Rummy bring scoring and contract information to the table. A wooden card holder keeps cards visible without having to grip a full hand throughout a game."
    },
    {
      "heading": "Heirloom-quality cribbage",
      "text": "Looking for a gift that is also a working game? See our dedicated cribbage board collection for personalized boards and three-dimensional relief carvings."
    }
  ],
  "browse": {
    "href": "/for-your-table/#table-games",
    "label": "Browse game photographs"
  },
  "cta": "Ask about a wooden game"
};

export function meta() {
  return productLandingMeta(spec);
}

export default function CollectionPage() {
  return <ProductLanding spec={spec} />;
}
