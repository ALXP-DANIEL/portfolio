import { getFeaturedProjects, getProjects } from "@/lib/work";
import WorkIndex from "./work-index";
import WorkIntro from "./work-intro";
import WorkRefresh from "./work-refresh";
import WorkSpotlight from "./work-spotlight";

export default async function WorkContent({
  headingAs = "h1",
}: {
  headingAs?: "h1" | "h2";
}) {
  const [projects, featured] = await Promise.all([
    getProjects(),
    getFeaturedProjects(),
  ]);

  return (
    <div className="space-y-20">
      <WorkIntro headingAs={headingAs} />
      {featured.length > 0 ? <WorkSpotlight projects={featured} /> : null}
      <WorkIndex projects={projects} />
      <WorkRefresh />
    </div>
  );
}
