import type { Metadata } from "next";
import VideoTile from "@/components/VideoTile";
import { PageHeader } from "@/components/Heading";
import { Instagram } from "@/components/Icons";
import { customerReviews, reels } from "@/content/videos";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Reels, outlets and moments from Karunaada Cafe on Instagram.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader title="See the brand live" intro="Outlets, pours and festival energy, straight from our Instagram.">
        <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
          <Instagram />
          Follow {site.instagramHandle}
        </a>
      </PageHeader>

      {/* Videos come from content/videos.ts */}
      <section className="mx-auto max-w-6xl px-4 py-16 lg:py-20">
        <ul className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...reels, ...customerReviews].map((video, i) => (
            <li key={i}>
              <VideoTile video={video} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
