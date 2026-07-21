import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Image Credits",
  description:
    "Photography credits and licence attribution for imagery used on The Tribe Inn website.",
  alternates: { canonical: "/credits" },
  robots: { index: false, follow: true },
};

type ManifestEntry = {
  file: string;
  depicts: "region" | "property";
  source: string;
  source_url: string;
  page_url: string;
  licence: string;
  author: string;
  title: string;
};

/**
 * Attribution page.
 *
 * Wikimedia Commons images are CC BY-SA / CC BY / CC0. The share-alike and
 * attribution licences REQUIRE crediting the photographer and naming the
 * licence — this page discharges that obligation. Unsplash images do not
 * require attribution, but crediting the photographer is good manners and
 * costs nothing.
 *
 * Reads public/images/manifest.json at build time, so credits can never drift
 * out of sync with the images actually in the repo.
 */
function readManifest(): [string, ManifestEntry][] {
  const file = path.join(process.cwd(), "public", "images", "manifest.json");
  if (!fs.existsSync(file)) return [];
  const data = JSON.parse(fs.readFileSync(file, "utf8")) as Record<string, ManifestEntry>;
  return Object.entries(data).sort(([, a], [, b]) => a.source.localeCompare(b.source));
}

export default function CreditsPage() {
  const entries = readManifest();
  const needsAttribution = entries.filter((e) => e[1].source === "Wikimedia Commons");
  const unsplash = entries.filter((e) => e[1].source === "Unsplash");

  return (
    <main className="bg-cream-light pb-24 pt-36 sm:pb-32 sm:pt-44">
      <div className="container-narrow">
        <SectionHeading
          as="h1"
          eyebrow="Credits"
          title="Photography &amp; licences"
          intro="Imagery on this site comes from Wikimedia Commons and Unsplash. Photographs of the Baspa valley, Chitkul, Sangla and Kinnaur are genuine images of those places, credited below."
        />

        {needsAttribution.length > 0 && (
          <section className="mt-16">
            <h2 className="font-serif text-2xl text-forest-deep">Wikimedia Commons</h2>
            <p className="mt-2 text-sm text-stone">
              Used under Creative Commons licences, which require attribution.
            </p>
            <ul className="mt-6 divide-y divide-forest/10 border-t border-forest/10">
              {needsAttribution.map(([slot, e]) => (
                <li key={slot} className="py-4">
                  <p className="text-sm font-medium text-forest-deep">{e.title}</p>
                  <p className="mt-1 text-sm text-stone">
                    <span>{e.author}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{e.licence}</span>
                    {e.page_url && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <a
                          href={e.page_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-forest/30 underline-offset-4 transition-colors hover:text-forest"
                        >
                          Source
                        </a>
                      </>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {unsplash.length > 0 && (
          <section className="mt-16">
            <h2 className="font-serif text-2xl text-forest-deep">Unsplash</h2>
            <p className="mt-2 text-sm text-stone">
              Used under the Unsplash Licence. Attribution is not required, but the
              photographers are credited here with thanks.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-stone">
              {Array.from(new Set(unsplash.map(([, e]) => e.author))).sort().join(" · ")}
            </p>
          </section>
        )}

        {entries.length === 0 && (
          <p className="mt-16 text-stone">
            No image manifest found. Run <code>python3 scripts/fetch-images.py</code> to
            generate one.
          </p>
        )}
      </div>
    </main>
  );
}
