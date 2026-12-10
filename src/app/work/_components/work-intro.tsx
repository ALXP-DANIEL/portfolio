import PageIntro from "@/components/page-intro";

export default function WorkIntro({
  headingAs = "h1",
}: {
  headingAs?: "h1" | "h2";
}) {
  return (
    <PageIntro
      as={headingAs}
      title="Things I've built"
      description="Products, tools, and experiments — interfaces I designed and shipped, with the occasional weekend rabbit hole. Hover a project to preview it."
    />
  );
}
