import { ProjectGallery } from "@/components/project-media";
import { StandardProjectContent } from "@/components/project-page";
import { gicleeClubBranding, serviceRows } from "@/data/giclee-club";

/**
 * The brand gallery, then the website and e-commerce work: the same content
 * as angelinaseverino.com/giclee-club.
 */
export function GicleeBrandingCaseStudy() {
  return (
    <>
      <StandardProjectContent project={gicleeClubBranding} />
      <section aria-label="Website and e-commerce design" className="bg-[#fdfaf5]" style={{ marginTop: "1%" }}>
        <ProjectGallery rows={serviceRows} eagerFirstRow={false} />
      </section>
    </>
  );
}
