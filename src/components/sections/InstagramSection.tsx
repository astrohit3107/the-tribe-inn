import { Instagram, ArrowUpRight } from "lucide-react";
import type { MediaPlaceholder } from "@/lib/images";
import { Media } from "@/components/ui/Media";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * A real post fetched from the Instagram Graph API.
 *
 * WIRING THIS UP LATER
 * --------------------
 * A live feed needs an Instagram Business/Creator account, a linked Facebook
 * Page, and a long-lived access token (Instagram Graph API — the older Basic
 * Display API was retired). Once you have a token:
 *
 *   1. Store it as INSTAGRAM_TOKEN in your deployment environment.
 *   2. Fetch in a Server Component or a revalidated route handler:
 *      GET https://graph.instagram.com/me/media
 *          ?fields=id,caption,media_url,permalink,media_type&access_token=...
 *   3. Map the response to InstagramPost[] and pass it as `posts`.
 *
 * Until then the section renders the curated fallback below — real photography
 * with a clear invitation to follow, never an empty or broken embed.
 */
export type InstagramPost = {
  id: string;
  permalink: string;
  mediaUrl: string;
  caption?: string;
};

export function InstagramSection({
  handle,
  profileUrl,
  eyebrow,
  title,
  intro,
  fallbackMedia = [],
  posts = [],
  background = "cream-light",
}: {
  /** Display handle, without the @ */
  handle: string;
  profileUrl: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  /** Site photography shown until the live feed is connected. */
  fallbackMedia?: MediaPlaceholder[];
  /** Live posts, once an API token is configured. */
  posts?: InstagramPost[];
  background?: "cream" | "cream-light" | "forest";
}) {
  const live = posts.length > 0;
  const dark = background === "forest";
  const tiles = live ? posts.slice(0, 6) : fallbackMedia.slice(0, 6);

  return (
    <section
      className={cn(
        "py-24 sm:py-32",
        background === "forest"
          ? "bg-forest-deep"
          : background === "cream"
            ? "bg-cream"
            : "bg-cream-light",
      )}
    >
      <div className="container-wide">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          intro={intro}
          align="center"
          tone={dark ? "light" : "dark"}
        />

        {tiles.length > 0 && (
          <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {live
              ? (tiles as InstagramPost[]).map((post) => (
                  <Reveal key={post.id} className="block">
                    <a
                      href={post.permalink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative block aspect-square overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={post.mediaUrl}
                        alt={post.caption?.slice(0, 120) ?? `Instagram post from @${handle}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-forest-deep/0 text-cream-light opacity-0 transition-all duration-500 group-hover:bg-forest-deep/45 group-hover:opacity-100">
                        <Instagram className="h-7 w-7" aria-hidden="true" />
                      </span>
                    </a>
                  </Reveal>
                ))
              : (tiles as MediaPlaceholder[]).map((item, i) => (
                  <Reveal key={item.id} delay={0.04 * (i % 3)} className="block">
                    <Media
                      media={item}
                      rounded="rounded-2xl"
                      className="aspect-square w-full"
                      sizes="(max-width: 640px) 50vw, 33vw"
                    />
                  </Reveal>
                ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Button href={profileUrl} external variant={dark ? "outline-light" : "ghost"} size="lg">
            <Instagram className="h-4 w-4" aria-hidden="true" />
            @{handle}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          {!live && (
            <p className={cn("mt-4 text-sm", dark ? "text-cream/55" : "text-stone/75")}>
              Follow along for what the valley is doing this week.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
