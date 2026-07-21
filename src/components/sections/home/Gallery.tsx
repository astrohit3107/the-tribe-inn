import { gallery } from "@/lib/content/home";
import { MasonryGallery } from "@/components/sections/MasonryGallery";

export function Gallery() {
  return (
    <MasonryGallery
      items={gallery}
      eyebrow="Moments"
      title="A window into the valley"
      intro="Snapshots of life at The Tribe Inn — from misted mornings to firelit nights."
    />
  );
}
