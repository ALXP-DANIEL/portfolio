import WorkContent from "@/app/work/_components/work-content";
import { createPageMetadata } from "@/lib/metadata";
import Hero from "./_components/hero";
import HomeStory from "./_components/home-story";

export const metadata = createPageMetadata({
  path: "/",
  title: "Home",
  type: "Portfolio",
});

export default function Home() {
  return (
    <div className="space-y-32 sm:space-y-40">
      <Hero />
      <WorkContent headingAs="h2" />
      <HomeStory />
    </div>
  );
}
