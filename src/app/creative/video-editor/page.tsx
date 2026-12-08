import CreativeWorkPage from "@/components/CreativeWorkPage";
import { videoEditorItems } from "@/data/creative-media";

export default function VideoEditorPage() {
  return <CreativeWorkPage title="Video editor" intro="Post-production, pacing, and the finishing details that shape a clear, polished cut. My editing experience includes short-form content, client-facing work, color grading, stabilization, transitions, and audio." items={videoEditorItems}/>;
}
