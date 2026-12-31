import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("for-business", "routes/for-business.tsx"),
  route("for-your-table", "routes/for-your-table.tsx"),
  route("cribbage-boards", "routes/cribbage-boards.tsx"),
  route("slate-coasters", "routes/slate-coasters.tsx"),
  route("wooden-games", "routes/wooden-games.tsx"),
  route("custom-signs", "routes/custom-signs.tsx"),
  route("realtor-closing-gifts", "routes/realtor-closing-gifts.tsx"),
  route("about", "routes/about.tsx"),
  route("contact", "routes/contact.tsx"),
] satisfies RouteConfig;
