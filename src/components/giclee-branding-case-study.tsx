import { Media, ProjectGallery } from "@/components/project-media";
import { StandardProjectContent } from "@/components/project-page";
import {
  HomepageScrollVisual,
  LondonStudioVisual,
  ResponsiveSiteVisual,
  TabletSiteVisual,
} from "@/components/giclee-site-visuals";
import {
  filePreparationVisuals,
  gicleeClubBranding,
  serviceContactSheet,
  serviceVisuals,
} from "@/data/giclee-club";
import styles from "./giclee-case-study.module.css";

/**
 * The Branding gallery, followed by the website and e-commerce work that
 * used to sit in the AI Preflight case study.
 */
export function GicleeBrandingCaseStudy() {
  return (
    <>
      <StandardProjectContent project={gicleeClubBranding} />
      <div className={styles.caseStudy}>
        <section className={styles.service}>
          <div className={styles.lead}>
            <h2>Make the next decision clear</h2>
            <p>
              Choosing a paper, sizing an image and preparing a file are all
              decisions about the same print. The digital service brings them
              together. Earlier layouts show how we organised specialist
              advice around the questions artists bring to the studio.
            </p>
          </div>
          <div className={`${styles.gallery} ${styles.serviceMedia}`}>
            <ResponsiveSiteVisual />
            <ProjectGallery rows={serviceVisuals} eagerFirstRow={false} />
          </div>
          <div className={`${styles.gallery} ${styles.serviceMedia} ${styles.serviceMore}`}>
            <ProjectGallery rows={filePreparationVisuals} eagerFirstRow={false} />
            <TabletSiteVisual />
            <LondonStudioVisual />
            <Media item={serviceContactSheet} />
            <HomepageScrollVisual />
          </div>
        </section>
      </div>
    </>
  );
}
