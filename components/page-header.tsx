import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

// The title block at the top of every inner page
export function PageHeader({ title, intro, eyebrow }: { title: string; intro?: string; eyebrow?: string }) {
  return (
    <Container className="pt-16 sm:pt-24">
      <div className="border-b border-border pb-10">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} intro={intro} />
      </div>
    </Container>
  );
}
