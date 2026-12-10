import { createPageMetadata } from "@/lib/metadata";
import WorkContent from "./_components/work-content";

export const metadata = createPageMetadata({
  path: "/work",
  title: "Work",
  description: "Selected work — products, tools, and experiments.",
  type: "Work",
});

export default function WorkPage() {
  return <WorkContent headingAs="h1" />;
}
