import CreativeWorkPage from "@/components/CreativeWorkPage";
import { videographerItems } from "@/data/creative-media";

export default function VideographerPage() {
  return <CreativeWorkPage title="Videographer" intro="I have conceptualized, filmed, and edited short-form content, shaping visual stories from initial idea through final delivery." items={videographerItems}/>;
}
