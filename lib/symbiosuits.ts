// Dossier de plans de l'exosquelette Symbiosuits, établi à partir du modèle 3D.
// Plans en projection européenne, conformes aux normes ISO de dessin technique.
import type { L10n } from "./cad";

export type PlanSheet = {
  id: string;
  src: string;
  thumb: string;
  format: "A3" | "A2";
  scale: string;
  title: L10n;
  content: L10n;
};

const P = (id: string, format: "A3" | "A2", scale: string, title: L10n, content: L10n): PlanSheet => ({
  id,
  src: `/images/symbiosuits/plans/${id}-m.jpg`,
  thumb: `/images/symbiosuits/plans/${id}-m.jpg`,
  format,
  scale,
  title,
  content,
});

export const symbiosuitsPlans: PlanSheet[] = [
  P("SYM-000", "A3", "1:10", { fr: "Plan d'ensemble", en: "General assembly" },
    { fr: "Vues de face, de gauche et de dessus, axonométrie repérée, cotes d'encombrement et hauteurs d'axes, nomenclature des 12 repères.", en: "Front, left and top views, numbered axonometric view, overall dimensions and joint axis heights, 12-item parts list." }),
  P("SYM-001", "A2", "1:5", { fr: "Vue éclatée", en: "Exploded view" },
    { fr: "Éclaté axonométrique du côté droit, trajectoires de montage en trait mixte fin, repères ISO 6433.", en: "Axonometric exploded view of the right side, assembly paths as thin chain lines, ISO 6433 item references." }),
  P("SYM-100", "A3", "1:1", { fr: "Motoréducteur de hanche", en: "Hip gearmotor" },
    { fr: "Coupe A-A hachurée, vue de gauche, Ø132, cercle de perçage 8 x M5 sur Ø84,3, six pans de sortie.", en: "Hatched section A-A, left view, Ø132, 8 x M5 bolt circle on Ø84.3, hexagonal output." }),
  P("SYM-200", "A3", "1:1", { fr: "Motoréducteur de genou", en: "Knee gearmotor" },
    { fr: "Coupe A-A, Ø98, cercle de perçage 6 x M4 sur Ø61,2, longueurs 36 et 42,5.", en: "Section A-A, Ø98, 6 x M4 bolt circle on Ø61.2, lengths 36 and 42.5." }),
  P("SYM-300", "A2", "1:2", { fr: "Structure de cuisse", en: "Thigh structure" },
    { fr: "Bras ajouré, entraxe hanche genou 400, rayons R56 et R44, coques et sangles.", en: "Lightened strut, 400 hip to knee centre distance, R56 and R44 radii, shells and straps." }),
  P("SYM-400", "A2", "1:2", { fr: "Structure de jambe", en: "Shank structure" },
    { fr: "Bras ajouré, entraxe genou cheville 405, rayons R42 et R26, protège-tibia et manchette.", en: "Lightened strut, 405 knee to ankle centre distance, R42 and R26 radii, shin guard and cuff." }),
  P("SYM-500", "A3", "1:2", { fr: "Vérin de cheville", en: "Ankle actuator" },
    { fr: "Coupe longitudinale A-A, entraxe des chapes 334, corps Ø37, tige Ø13, axes Ø10.", en: "Longitudinal section A-A, 334 clevis centre distance, Ø37 body, Ø13 rod, Ø10 pins." }),
  P("SYM-600", "A2", "1:2", { fr: "Botte et articulation de cheville", en: "Boot and ankle joint" },
    { fr: "Trois vues, axe de cheville à 95 de la semelle, moyeu Ø60, patte de talon à 84 de l'axe.", en: "Three views, ankle axis 95 above the sole, Ø60 hub, heel lug 84 from the axis." }),
  P("SYM-700", "A3", "1:2", { fr: "Module dorsal", en: "Back module" },
    { fr: "Batterie, contrôleur, hublot et ailettes de dissipation, encombrement 281 x 83 x 265.", en: "Battery, controller, display window and cooling fins, 281 x 83 x 265 envelope." }),
  P("SYM-800", "A3", "1:1", { fr: "Genouillère", en: "Knee guard" },
    { fr: "Coque composite, insert rainuré et biellettes de liaison au bras de jambe.", en: "Composite shell, grooved insert and links to the shank strut." }),
  P("SYM-900", "A3", "1:5", { fr: "Ceinture pelvienne", en: "Pelvic belt" },
    { fr: "Cerceau, supports de moteur de hanche à 382 d'entraxe, plastron et panneau lombaire.", en: "Hoop, hip motor brackets 382 apart, front plate and lumbar panel." }),
];

export const symbiosuitsStandards = [
  { code: "ISO 5457", fr: "formats, cadre et quadrillage", en: "sizes, border and grid" },
  { code: "ISO 7200", fr: "cartouche", en: "title block" },
  { code: "ISO 5456-2", fr: "projection européenne", en: "first-angle projection" },
  { code: "ISO 128", fr: "traits, coupes et hachures", en: "lines, sections and hatching" },
  { code: "ISO 129-1", fr: "cotation", en: "dimensioning" },
  { code: "ISO 3098", fr: "écriture", en: "lettering" },
  { code: "ISO 5455", fr: "échelles", en: "scales" },
  { code: "ISO 6433 / 7573", fr: "repères et nomenclature", en: "item references and parts list" },
  { code: "ISO 2768-mK", fr: "tolérances générales", en: "general tolerances" },
];
