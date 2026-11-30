import ProjectPage from "@/components/ProjectPage";
import { ArthrodeseShowcase } from "@/components/LabShowcase";

export const metadata = {
  title: "Plaque d'arthrodèse · Emmanuel Bailly",
  description:
    "Plaque d'arthrodèse T12-L1 sur mesure : segmentation du scanner sous Mimics, conception et positionnement de l'implant sous 3-Matic. TP M2 BTI.",
};

export default function Page() {
  return (
    <ProjectPage
      slug="plaque-arthrodese"
      heroImage="/images/arthrodese/plaque-positionnee.jpg"
      extra={<ArthrodeseShowcase />}
    />
  );
}
