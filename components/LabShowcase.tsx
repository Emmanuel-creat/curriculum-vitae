"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

type Img = { src: string; fr: string; en: string; light?: boolean };
type Lang = "fr" | "en";

const FEMUR = "#a3e635";
const SPINE = "#60a5fa";

/* ------------------------------------------------------------------ */
/* Col du fémur                                                        */
/* ------------------------------------------------------------------ */

export function FemurShowcase() {
  const { lang } = useI18n();
  const fr = lang === "fr";
  const IMG = "/images/col-du-femur";

  const model = [
    { v: "26,5 mm", ven: "26.5 mm", l: fr ? "rayon de la tête fémorale" : "femoral head radius" },
    { v: "129,6°", ven: "129.6°", l: fr ? "angle cervico-diaphysaire, dans la norme adulte" : "neck-shaft angle, within adult range" },
    { v: "17 000 MPa", ven: "17,000 MPa", l: fr ? "module d'Young de l'os cortical, ν = 0,3" : "cortical bone Young's modulus, ν = 0.3" },
    { v: "< 1 000", ven: "< 1,000", l: fr ? "nœuds, tétraèdres linéaires C3D4" : "nodes, linear C3D4 tetrahedra" },
  ];

  const cases = [
    { f: "9 345", fen: "9,345", h: fr ? "0,25 m" : "0.25 m", mises: "36,5", misesEn: "36.5", e: "0,156", een: "0.156", r: "0,21", ren: "0.21" },
    { f: "13 500", fen: "13,500", h: fr ? "0,5 m" : "0.5 m", mises: "52,6", misesEn: "52.6", e: "0,225", een: "0.225", r: "0,31", ren: "0.31" },
    { f: "18 900", fen: "18,900", h: "1 m", mises: "73,7", misesEn: "73.7", e: "0,316", een: "0.316", r: "0,43", ren: "0.43" },
    { f: "32 400", fen: "32,400", h: fr ? "3 m, 1er étage" : "3 m, 1st floor", mises: "126,3", misesEn: "126.3", e: "0,541", een: "0.541", r: "0,74", ren: "0.74" },
    { f: "45 730", fen: "45,730", h: fr ? "6 m, 2e étage" : "6 m, 2nd floor", mises: "178", misesEn: "178", e: "0,763", een: "0.763", r: "1,04", ren: "1.04", extra: true },
    { f: "55 930", fen: "55,930", h: fr ? "9 m, 3e étage" : "9 m, 3rd floor", mises: "218", misesEn: "218", e: "0,933", een: "0.933", r: "1,28", ren: "1.28", extra: true },
  ];

  const floors = [
    { lvl: fr ? "1er étage" : "1st floor", h: "3 m", f: fr ? "32,4 kN" : "32.4 kN", ok: true, v: fr ? "Pas de fracture, marge de 26 %" : "No fracture, 26 % margin" },
    { lvl: fr ? "Seuil" : "Threshold", h: "5,5 m", hen: "5.5 m", f: fr ? "43,8 kN" : "43.8 kN", ok: null, v: fr ? "Limite en traction atteinte" : "Tensile limit reached" },
    { lvl: fr ? "2e étage" : "2nd floor", h: "6 m", f: fr ? "45,7 kN" : "45.7 kN", ok: false, v: fr ? "Fracture du col" : "Neck fracture" },
    { lvl: fr ? "3e étage" : "3rd floor", h: "9 m", f: fr ? "55,9 kN" : "55.9 kN", ok: false, v: fr ? "Fracture du col" : "Neck fracture" },
  ];

  return (
    <div className="space-y-24">
      <Block
        accent={FEMUR}
        title={fr ? "Du scanner au maillage" : "From CT scan to mesh"}
        intro={
          fr
            ? "Le fémur est segmenté sous Mimics à partir d'un scanner, puis nettoyé sous 3-Matic. Seule l'extrémité proximale est conservée, coupée sous le petit trochanter. Le volume est maillé, exporté au format .inp et importé dans Abaqus (unités : mm, N, MPa)."
            : "The femur is segmented in Mimics from a CT scan, then cleaned up in 3-Matic. Only the proximal end is kept, cut below the lesser trochanter. The volume is meshed, exported as .inp and imported into Abaqus (units: mm, N, MPa)."
        }
      >
        <Pipeline
          accent={FEMUR}
          steps={[
            ["Mimics", fr ? "seuillage et retouches coupe par coupe" : "thresholding and slice-by-slice edits"],
            ["3-Matic", fr ? "découpe, réparation, lissage, maillage C3D4" : "cut, repair, smoothing, C3D4 mesh"],
            ["Abaqus", fr ? "matériau, conditions limites, 4 calculs" : "material, boundary conditions, 4 runs"],
            [fr ? "Analyse" : "Analysis", fr ? "critère en déformation, hauteur critique" : "strain criterion, critical height"],
          ]}
        />
        <div className="mt-6 grid gap-4 grid-cols-2 lg:grid-cols-4">
          {model.map((s, i) => (
            <Stat key={i} accent={FEMUR} value={fr ? s.v : s.ven} label={s.l} />
          ))}
        </div>
      </Block>

      <Block
        accent={FEMUR}
        title={fr ? "Conditions limites et chargement" : "Boundary conditions and loading"}
        intro={
          fr
            ? "La section diaphysaire est encastrée. La force d'impact est répartie sur le sommet de la tête, verticale : sans muscles, rien n'incline la réaction du sol. Un point de référence au centre du col, relié par un couplage distributing qui ne rigidifie pas l'os, relève l'effort et le moment transmis."
            : "The shaft section is fully fixed. The impact force is spread over the top of the head, vertical: with no muscles, nothing tilts the ground reaction. A reference point at the neck centre, linked by a distributing coupling that does not stiffen the bone, reads the transmitted force and moment."
        }
      >
        <div className="grid gap-4 items-start lg:grid-cols-[1.4fr_1fr]">
          <Figure img={{ src: `${IMG}/modele.jpg`, fr: "Modèle Abaqus : encastrement de la base et charge répartie sur la tête", en: "Abaqus model: fixed base and load spread over the head" }} lang={lang} wide />
          <div className="brick p-6 space-y-5">
            <div className="text-[10px] uppercase tracking-[0.2em] font-mono text-chrome-500">
              {fr ? "De la hauteur à la force" : "From height to force"}
            </div>
            <div className="font-mono text-chrome-100 text-sm sm:text-base leading-relaxed">
              F = m g + √((m g)² + 2 m g h k)
            </div>
            <div className="font-mono text-chrome-100 text-sm sm:text-base">h = (F − m g)² / (2 m g k)</div>
            <p className="text-sm text-chrome-400 leading-relaxed">
              {fr
                ? "L'énergie de chute est absorbée par la seule chaîne osseuse fémur et tibia, vue comme un ressort de raideur k = 0,5 kN/mm. Chaque jambe reçoit la moitié de la masse : m = 35 kg pour une personne de 70 kg."
                : "Fall energy is absorbed by the femur and tibia chain alone, treated as a spring of stiffness k = 0.5 kN/mm. Each leg carries half the mass: m = 35 kg for a 70 kg person."}
            </p>
          </div>
        </div>
      </Block>

      <Block
        accent={FEMUR}
        title={fr ? "Contraintes de von Mises" : "Von Mises stress"}
        intro={
          fr
            ? "La contrainte est maximale à la base inférieure du col, vers le calcar, pour les quatre chargements. Elle passe de 36 MPa à 126 MPa, en restant sous la résistance en compression du cortical (193 MPa, Reilly et Burstein, 1975)."
            : "Stress peaks at the lower base of the neck, near the calcar, for all four loads. It rises from 36 MPa to 126 MPa, staying below cortical compressive strength (193 MPa, Reilly and Burstein, 1975)."
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Figure img={{ src: `${IMG}/mises-9345.jpg`, fr: "9 345 N : 36,5 MPa au maximum", en: "9,345 N: 36.5 MPa peak" }} lang={lang} wide />
          <Figure img={{ src: `${IMG}/mises-13500.jpg`, fr: "13 500 N, saut de 0,5 m : 52,6 MPa", en: "13,500 N, 0.5 m jump: 52.6 MPa" }} lang={lang} wide />
          <Figure img={{ src: `${IMG}/mises-18900.jpg`, fr: "18 900 N, saut de 1 m : 73,7 MPa", en: "18,900 N, 1 m jump: 73.7 MPa" }} lang={lang} wide />
          <Figure img={{ src: `${IMG}/mises-32400.jpg`, fr: "32 400 N, saut du 1er étage : 126,3 MPa", en: "32,400 N, 1st floor jump: 126.3 MPa" }} lang={lang} wide />
        </div>
      </Block>

      <Block
        accent={FEMUR}
        title={fr ? "Déformation principale maximale" : "Maximum principal strain"}
        intro={
          fr
            ? "Pour l'os, la déformation prédit mieux la rupture que la contrainte. La limite retenue est 0,73 % en traction (Schileo et al., 2008). L'allongement est maximal sur la face supérieure du col, à sa jonction avec le grand trochanter : c'est la zone tendue par la flexion du col."
            : "For bone, strain predicts failure better than stress. The limit used is 0.73 % in tension (Schileo et al., 2008). Elongation peaks on the upper face of the neck, where it meets the greater trochanter: the zone put in tension by neck bending."
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Figure img={{ src: `${IMG}/emax-9345.jpg`, fr: "9 345 N : 0,156 %", en: "9,345 N: 0.156 %" }} lang={lang} wide />
          <Figure img={{ src: `${IMG}/emax-13500.jpg`, fr: "13 500 N : 0,225 %", en: "13,500 N: 0.225 %" }} lang={lang} wide />
          <Figure img={{ src: `${IMG}/emax-18900.jpg`, fr: "18 900 N : 0,316 %", en: "18,900 N: 0.316 %" }} lang={lang} wide />
          <Figure img={{ src: `${IMG}/emax-32400.jpg`, fr: "32 400 N : 0,541 %, soit 74 % de la limite", en: "32,400 N: 0.541 %, i.e. 74 % of the limit" }} lang={lang} wide />
        </div>
      </Block>

      <Block
        accent={FEMUR}
        title={fr ? "Réponse à la question" : "Answering the question"}
        intro={
          fr
            ? "Les résultats sont strictement proportionnels à la force (3,90 MPa et 0,0167 % par kN), ce qui permet d'extrapoler aux étages supérieurs. La limite de 0,73 % est atteinte pour 43,8 kN, soit une chute d'environ 5,5 m."
            : "Results are strictly proportional to force (3.90 MPa and 0.0167 % per kN), which allows extrapolation to higher floors. The 0.73 % limit is reached at 43.8 kN, i.e. a fall of about 5.5 m."
        }
      >
        <div className="brick overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="text-[10px] uppercase tracking-[0.2em] font-mono text-chrome-500 border-b border-white/5">
                <th className="text-left px-4 py-3 font-normal">{fr ? "Force (N)" : "Force (N)"}</th>
                <th className="text-left px-4 py-3 font-normal">{fr ? "Hauteur" : "Height"}</th>
                <th className="text-right px-4 py-3 font-normal">Mises (MPa)</th>
                <th className="text-right px-4 py-3 font-normal">E max (%)</th>
                <th className="text-right px-4 py-3 font-normal">{fr ? "Facteur de risque" : "Risk factor"}</th>
              </tr>
            </thead>
            <tbody>
              {cases.map((c) => {
                const risk = parseFloat(c.ren);
                return (
                  <tr key={c.f} className="border-b border-white/5 last:border-0">
                    <td className="px-4 py-3 font-mono text-chrome-100">
                      {fr ? c.f : c.fen}
                      {c.extra && <span className="ml-2 text-[10px] text-chrome-500 font-sans">{fr ? "extrapolé" : "extrapolated"}</span>}
                    </td>
                    <td className="px-4 py-3 text-chrome-300">{c.h}</td>
                    <td className="px-4 py-3 text-right font-mono text-chrome-200">{fr ? c.mises : c.misesEn}</td>
                    <td className="px-4 py-3 text-right font-mono text-chrome-200">{fr ? c.e : c.een}</td>
                    <td className="px-4 py-3 text-right font-mono" style={{ color: risk >= 1 ? "#f87171" : FEMUR }}>
                      {fr ? c.r : c.ren}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid gap-4 grid-cols-2 lg:grid-cols-4">
          {floors.map((f) => {
            const color = f.ok === true ? FEMUR : f.ok === false ? "#f87171" : "#facc15";
            return (
              <div key={f.lvl} className="brick p-5">
                <div className="flex items-center gap-2">
                  <VerdictIcon ok={f.ok} color={color} />
                  <span className="text-xs uppercase tracking-[0.2em] font-mono text-chrome-500">{f.lvl}</span>
                </div>
                <div className="mt-3 font-display font-semibold text-2xl md:text-3xl" style={{ color }}>
                  {fr ? f.h : f.hen ?? f.h}
                </div>
                <div className="mt-1 text-xs font-mono text-chrome-400">{f.f}</div>
                <div className="mt-2 text-sm text-chrome-300 leading-snug">{f.v}</div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-sm text-chrome-400 max-w-4xl leading-relaxed">
          {fr
            ? "Deux réserves : la déformation minimale en compression n'a pas été extraite, et si elle atteint sa limite (−1,04 %) avant la traction, la hauteur critique serait plus basse. Surtout, un os entièrement cortical est trois à quatre fois plus résistant qu'un fémur réel, qui rompt entre 8 et 12 kN lors des essais. Le modèle répond à la question posée, mais ne doit pas être lu comme une hauteur de sécurité."
            : "Two caveats: minimum (compressive) strain was not extracted, and if it reaches its limit (−1.04 %) before tension does, the critical height would be lower. Above all, a fully cortical bone is three to four times stronger than a real femur, which fails between 8 and 12 kN in tests. The model answers the question asked, but must not be read as a safe height."}
        </p>
      </Block>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Plaque d'arthrodèse T12-L1                                          */
/* ------------------------------------------------------------------ */

export function ArthrodeseShowcase() {
  const { lang } = useI18n();
  const fr = lang === "fr";
  const IMG = "/images/arthrodese";

  const spec = [
    [fr ? "Indication" : "Indication", fr ? "Arthrodèse T12-L1 avec greffe osseuse" : "T12-L1 fusion with bone graft"],
    [fr ? "Forme" : "Shape", fr ? "Rectangle à angles arrondis, congés de 4 mm" : "Rectangle with rounded corners, 4 mm fillets"],
    [fr ? "Dimensions" : "Dimensions", "50 x 30 x 3 mm"],
    [fr ? "Vis" : "Screws", fr ? "4 (2 par vertèbre), diamètre 4 mm" : "4 (2 per vertebra), 4 mm diameter"],
    [fr ? "Longueur des vis" : "Screw length", fr ? "20 et 25 mm, monocorticales" : "20 and 25 mm, monocortical"],
    [fr ? "Matériau conseillé" : "Recommended material", "Ti-6Al-4V ELI (ISO 5832-3)"],
    [fr ? "Fichiers" : "Files", fr ? "Projets Mimics et 3-Matic, STL de la pièce plaque et vis" : "Mimics and 3-Matic projects, STL of the plate and screws part"],
  ];

  const stats = [
    { v: "50 x 30", l: fr ? "mm, sans déborder sur T11-T12 ni L1-L2" : "mm, without reaching T11-T12 or L1-L2" },
    { v: "3 mm", l: fr ? "d'épaisseur, extrusion sans dépouille" : "thick, extruded with no draft" },
    { v: "4 x 4 mm", l: fr ? "vis, deux par corps vertébral" : "screws, two per vertebral body" },
    { v: "2 mm", l: fr ? "de Wrap : lacunes fermées, espace discal conservé" : "Wrap: gaps closed, disc space kept" },
  ];

  return (
    <div className="space-y-24">
      <Block
        accent={SPINE}
        title={fr ? "Reconstruction de la colonne" : "Rebuilding the spine"}
        intro={
          fr
            ? "Un seuillage osseux capte tout le squelette, côtes et bassin compris. Split Mask et Region Grow isolent la colonne. L'os spongieux, moins dense, laisse des trous que je comble coupe par coupe avec Smart Fill sans boucher le canal vertébral ni les foramens. Le Wrap à 2 mm ferme les lacunes sans souder les vertèbres entre elles."
            : "Bone thresholding catches the whole skeleton, ribs and pelvis included. Split Mask and Region Grow isolate the spine. Less dense cancellous bone leaves holes that I fill slice by slice with Smart Fill, without closing the spinal canal or foramina. A 2 mm Wrap closes gaps without fusing the vertebrae together."
        }
      >
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-[1fr_1fr_1fr]">
          <Figure img={{ src: `${IMG}/masque-sagittal.jpg`, fr: "Masque de la colonne en coupe sagittale, après remplissage", en: "Spine mask on a sagittal slice, after filling", light: true }} lang={lang} tall />
          <Figure img={{ src: `${IMG}/colonne-face.jpg`, fr: "Modèle 3D après Wrap et lissage, de face", en: "3D model after Wrap and smoothing, front", light: true }} lang={lang} tall />
          <Figure img={{ src: `${IMG}/colonne-profil.jpg`, fr: "Modèle 3D, de profil", en: "3D model, side view", light: true }} lang={lang} tall />
        </div>
      </Block>

      <Block
        accent={SPINE}
        title={fr ? "Conception de la plaque" : "Designing the plate"}
        intro={
          fr
            ? "Esquisse de 50 x 30 mm avec des congés de 4 mm pour éviter les arêtes vives contre les tissus mous et les vaisseaux qui passent devant le rachis, extrusion à 3 mm, puis quatre vis créées avec Pins and Holes, têtes modélisées et fusion en une seule pièce."
            : "A 50 x 30 mm sketch with 4 mm fillets to avoid sharp edges against the soft tissue and vessels running in front of the spine, a 3 mm extrusion, then four screws created with Pins and Holes, modelled heads and a merge into a single part."
        }
      >
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Stat key={i} accent={SPINE} value={s.v} label={s.l} />
          ))}
        </div>
        <div className="mt-4 grid gap-4 items-start sm:grid-cols-[1fr_1.15fr]">
          <Figure img={{ src: `${IMG}/plaque-vis.jpg`, fr: "Plaque finale fusionnée avec ses quatre vis", en: "Final plate merged with its four screws", light: true }} lang={lang} tall />
          <Figure img={{ src: `${IMG}/extrusion.jpg`, fr: "Paramètres d'extrusion sous 3-Matic (3 mm)", en: "Extrusion settings in 3-Matic (3 mm)", light: true }} lang={lang} wide />
        </div>
        <div className="mt-4 brick p-5 sm:p-6">
          <div className="text-[10px] uppercase tracking-[0.2em] font-mono mb-3" style={{ color: SPINE }}>
            {fr ? "Écart volontaire au sujet" : "Deliberate departure from the brief"}
          </div>
          <p className="text-sm text-chrome-200 leading-relaxed">
            {fr
              ? "Le sujet imposait des vis de 10 mm de diamètre et 14 mm de long. Sur une plaque de 30 mm portant deux vis côte à côte, des trous de 10 mm laisseraient trop peu de matière entre les trous et le bord, là où la plaque travaille le plus. Et 14 mm n'ancreraient la vis que dans une petite partie du corps vertébral. J'ai retenu 4 mm de diamètre et 20 à 25 mm de long : meilleure tenue dans l'os spongieux, tout en restant monocortical, sans atteindre le mur postérieur ni le canal rachidien."
              : "The brief specified 10 mm diameter, 14 mm long screws. On a 30 mm plate carrying two screws side by side, 10 mm holes would leave too little material between holes and edge, exactly where the plate works hardest. And 14 mm would only anchor the screw in a small part of the vertebral body. I chose 4 mm diameter and 20 to 25 mm length: better hold in cancellous bone while staying monocortical, without reaching the posterior wall or the spinal canal."}
          </p>
        </div>
      </Block>

      <Block
        accent={SPINE}
        title={fr ? "Positionnement sur T12 et L1" : "Placement on T12 and L1"}
        intro={
          fr
            ? "La plaque est amenée en appui sur la face antérolatérale des deux vertèbres, en suivant la logique du chirurgien : elle enjambe l'espace discal qui recevra la greffe, une paire de vis par corps vertébral, à distance des plateaux. Une soustraction booléenne trace les trajets des vis dans l'os, puis le Fix Wizard vérifie qu'il ne reste aucun défaut de maillage."
            : "The plate is brought to rest on the anterolateral face of both vertebrae, following the surgeon's logic: it spans the disc space that will receive the graft, one pair of screws per vertebral body, away from the endplates. A Boolean subtraction traces the screw paths in the bone, then the Fix Wizard checks that no mesh defect remains."
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Figure img={{ src: `${IMG}/plaque-positionnee.jpg`, fr: "Plaque positionnée, les vis pénètrent dans les corps vertébraux", en: "Plate positioned, screws entering the vertebral bodies", light: true }} lang={lang} wide />
          <Figure img={{ src: `${IMG}/empreintes-vis.jpg`, fr: "Vue en points après soustraction : empreintes des vis", en: "Point view after subtraction: screw paths", light: true }} lang={lang} wide />
          <Figure img={{ src: `${IMG}/plaque-fixee-1.jpg`, fr: "Plaque fixée, vue antérolatérale", en: "Fixed plate, anterolateral view", light: true }} lang={lang} wide />
          <Figure img={{ src: `${IMG}/plaque-fixee-2.jpg`, fr: "Plaque fixée, vue de face", en: "Fixed plate, front view", light: true }} lang={lang} wide />
        </div>
      </Block>

      <Block
        accent={SPINE}
        title={fr ? "Dossier fabricant et chirurgien" : "Manufacturer and surgeon file"}
        intro={
          fr
            ? "Le rapport se termine par deux fiches. Pour le fabricant : géométrie, matériau et STL fermé, exporté après le Fix Wizard, bords arrondis et polis côté tissus mous. Pour le chirurgien : abord antérolatéral, vis à distance des plateaux, contrôle radioscopique de la trajectoire et de la longueur recommandé pendant l'intervention."
            : "The report ends with two sheets. For the manufacturer: geometry, material and a closed STL exported after the Fix Wizard, with rounded, polished edges on the soft tissue side. For the surgeon: anterolateral approach, screws away from the endplates, fluoroscopic check of path and length recommended during surgery."
        }
      >
        <div className="brick overflow-hidden">
          {spec.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[minmax(0,10rem)_1fr] gap-4 px-4 py-3 text-sm border-b border-white/5 last:border-0">
              <span className="text-chrome-500">{k}</span>
              <span className="text-chrome-100">{v}</span>
            </div>
          ))}
        </div>
      </Block>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Briques communes                                                    */
/* ------------------------------------------------------------------ */

function VerdictIcon({ ok, color }: { ok: boolean | null; color: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      {ok === true && <path d="M8 12.5l2.5 2.5L16 9.5" />}
      {ok === false && <path d="M9 9l6 6M15 9l-6 6" />}
      {ok === null && <path d="M12 7.5v5M12 16v.5" />}
    </svg>
  );
}

function Pipeline({ steps, accent }: { steps: string[][]; accent: string }) {
  return (
    <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
      {steps.map(([name, desc], i) => (
        <div key={name} className="brick p-4 relative">
          <div className="text-[10px] font-mono" style={{ color: accent }}>
            {String(i + 1).padStart(2, "0")}
          </div>
          <div className="mt-1 font-display text-lg text-chrome-50">{name}</div>
          <div className="mt-1 text-xs text-chrome-400 leading-snug">{desc}</div>
        </div>
      ))}
    </div>
  );
}

function Figure({ img, lang, tall, wide }: { img: Img; lang: Lang; tall?: boolean; wide?: boolean }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4 }}
      className="brick overflow-hidden flex flex-col h-full"
    >
      <div className={`relative ${img.light ? "bg-white" : "bg-ink-900"} ${tall ? "aspect-[3/4]" : wide ? "" : "aspect-[4/3]"}`}>
        <img
          src={img.src}
          alt={img[lang]}
          loading="lazy"
          className={wide ? "w-full h-auto block" : `absolute inset-0 w-full h-full ${img.light ? "object-contain p-2" : "object-cover"}`}
        />
      </div>
      <figcaption className="p-3 text-xs text-chrome-400">{img[lang]}</figcaption>
    </motion.figure>
  );
}

function Stat({ value, label, accent }: { value: string; label: string; accent: string }) {
  return (
    <div className="brick p-5">
      <div className="font-display font-semibold text-2xl md:text-3xl" style={{ color: accent }}>
        {value}
      </div>
      <div className="mt-2 text-sm text-chrome-300 leading-snug">{label}</div>
    </div>
  );
}

function Block({ title, intro, accent, children }: { title: string; intro: string; accent: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="flex items-center gap-3 mb-4">
        <div className="w-6 h-px" style={{ background: accent }} />
        <h2 className="text-xs uppercase tracking-[0.3em] font-mono" style={{ color: accent }}>
          {title}
        </h2>
      </div>
      <p className="text-lg text-chrome-200 leading-relaxed max-w-4xl mb-8">{intro}</p>
      {children}
    </section>
  );
}
