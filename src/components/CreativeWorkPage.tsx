import { PageFooter, PageHeading } from "@/components/PageFrame";
import MediaGallery from "@/components/MediaGallery";
import type { CreativeItem } from "@/components/MediaGallery";

export default function CreativeWorkPage({ title, intro, items, presentation = "phone" }: { title: string; intro: string; items: CreativeItem[]; presentation?: "phone" | "editorial" }) {
  return <main id="top" className="inner-page creative-page"><PageHeading title={title} intro={intro} />{items.length > 0 && <MediaGallery items={items} presentation={presentation}/>}<PageFooter /></main>;
}
