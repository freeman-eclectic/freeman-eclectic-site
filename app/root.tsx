import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import { withBasePath } from "./lib/withBasePath";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: withBasePath("/favicon.ico"), type: "image/x-icon", sizes: "16x16 32x32 48x48" },
  ...[16, 32, 48].map((size) => ({
    rel: "icon",
    href: withBasePath(`/favicon-${size}x${size}.png`),
    type: "image/png",
    sizes: `${size}x${size}`,
  })),
  { rel: "icon", href: withBasePath("/favicon.svg"), type: "image/svg+xml", sizes: "any" },
  { rel: "apple-touch-icon", href: withBasePath("/apple-touch-icon.png"), sizes: "180x180" },
  { rel: "mask-icon", href: withBasePath("/safari-pinned-tab.svg"), color: "#2b2f33" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,300;1,6..72,400&family=Instrument+Sans:wght@400;500;600&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Google Analytics 4: Freeman Eclectic website visitor and campaign attribution. */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-RBLG6FW2LN" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-RBLG6FW2LN');`,
          }}
        />
        <Meta />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", "@id": "https://freeman-eclectic.com/#organization", name: "Freeman Eclectic", url: "https://freeman-eclectic.com/", logo: "https://freeman-eclectic.com/apple-touch-icon.png", email: "info@freeman-eclectic.com", description: "A Minnesota woodworking and laser engraving shop crafting games, slate coasters, and personalized gifts.", sameAs: ["https://www.instagram.com/eclecticfreeman/", "https://www.facebook.com/p/Freeman-Eclectic-61572489123732/"] },
            { "@type": "WebSite", "@id": "https://freeman-eclectic.com/#website", name: "Freeman Eclectic", url: "https://freeman-eclectic.com/", publisher: { "@id": "https://freeman-eclectic.com/#organization" } }
          ]
        }) }} />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
