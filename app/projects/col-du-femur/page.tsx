import ProjectPage from "@/components/ProjectPage";
import { FemurShowcase } from "@/components/LabShowcase";

export const metadata = {
  title: "Col du fémur · Emmanuel Bailly",
  description:
    "Simulation par éléments finis d'un fémur proximal sous Abaqus : à partir de quelle hauteur un saut fracture-t-il le col du fémur ? TP M2 BTI.",
};

export default function Page() {
  return <ProjectPage slug="col-du-femur" heroImage="/images/col-du-femur/hero.jpg" extra={<FemurShowcase />} />;
}
