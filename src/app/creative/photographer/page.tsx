import CreativeWorkPage from "@/components/CreativeWorkPage";
import { photographerItems } from "@/data/creative-media";

export default function PhotographerPage() {
  return <CreativeWorkPage title="Photographer" intro="Photography is part of my visual storytelling practice, bringing close attention to framing, composition, and the details that shape an image." items={photographerItems} presentation="editorial"/>;
}
