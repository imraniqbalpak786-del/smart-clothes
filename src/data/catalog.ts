import heroSmartAtelier from '../assets/images/hero_smart_atelier_1795800922519.jpg';
import aetherSmartParka from '../assets/images/aether_smart_parka_1795800923483.jpg';
import aeroSculptTrench from '../assets/images/aero_sculpt_trench_1795800924421.jpg';
import merinoCarbonKnit from '../assets/images/merino_carbon_knit_1795800924621.jpg';
import zeroSeamBlazer from '../assets/images/zero_seam_blazer_1795800924686.jpg';
import solarWeaveJacket from '../assets/images/solar_weave_jacket_1795800924875.jpg';
import apexTechTrousers from '../assets/images/apex_tech_trousers_1795800925082.jpg';
import strataModularOvershirt from '../assets/images/strata_modular_overshirt_1795800925889.jpg';
import textileLabParka from '../assets/images/textile_lab_parka_1795800926796.jpg';

export type GarmentCategory = 'all' | 'outerwear' | 'knitwear' | 'tailored';
export type GarmentSize = 'S' | 'M' | 'L' | 'XL';

export interface Product {
  id: number;
  name: string;
  category: Exclude<GarmentCategory, 'all'>;
  categoryLabel: string;
  price: number;
  tag: string;
  spec: string;
  desc: string;
  imgPrimary: string;
  imgHover: string;
}

export interface TechNode {
  id: 'collar' | 'membrane' | 'cuff';
  number: string;
  label: string;
  title: string;
  desc: string;
  stat1Label: string;
  stat1Value: string;
  stat2Label: string;
  stat2Value: string;
  top: string;
  left: string;
}

export interface VideoChapter {
  id: string;
  indexLabel: string;
  duration: string;
  title: string;
  caption: string;
  src: string;
  poster: string;
}

export interface Review {
  id: number;
  name: string;
  initials: string;
  garment: string;
  rating: number;
  fit: 'Runs Slim' | 'True to Size' | 'Relaxed';
  date: string;
  comment: string;
}

export const HERO_MEDIA = {
  poster: heroSmartAtelier,
  videoSources: [
    'https://videos.pexels.com/video-files/3205917/3205917-uhd_2560_1440_25fps.mp4',
    'https://videos.pexels.com/video-files/6069112/6069112-uhd_2560_1440_25fps.mp4',
  ],
};

export const TEXTILE_LAB_IMAGE = textileLabParka;

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Aether-01 Smart Parka',
    category: 'outerwear',
    categoryLabel: 'Outerwear',
    price: 420,
    tag: 'Thermo-Adaptive',
    spec: 'Phase-Change Collar · 20K Hydro-Shield Membrane',
    desc: 'Our signature climate-reactive parka engineered with bio-wax microcapsules that regulate core temperature across sudden weather shifts.',
    imgPrimary: aetherSmartParka,
    imgHover: textileLabParka,
  },
  {
    id: 2,
    name: 'Aero-Sculpt Trench Coat',
    category: 'outerwear',
    categoryLabel: 'Outerwear',
    price: 490,
    tag: 'Wind-Tunnel Tested',
    spec: '3-Layer Japanese Memory Nylon · 340g Ultralight',
    desc: 'Fluid double-breasted architecture cut from wrinkle-immune Japanese technical twill with concealed magnetic storm closures.',
    imgPrimary: aeroSculptTrench,
    imgHover: heroSmartAtelier,
  },
  {
    id: 3,
    name: 'Kinetic Merino-Carbon Knit',
    category: 'knitwear',
    categoryLabel: 'Smart-Tech Knit',
    price: 245,
    tag: 'Conductive Yarn',
    spec: '78% Extra-Fine Merino · 22% Conductive Carbon Yarn',
    desc: '3D-knitted without a single shoulder seam. Conductive carbon fibers dissipate static and accelerate moisture evaporation.',
    imgPrimary: merinoCarbonKnit,
    imgHover: strataModularOvershirt,
  },
  {
    id: 4,
    name: 'Zero-Seam Tailored Blazer',
    category: 'tailored',
    categoryLabel: 'Kinetic Tailored',
    price: 380,
    tag: '360° Stretch Weave',
    spec: 'Ultrasonic Bonded Seams · Stain-Repellent Finish',
    desc: 'Boardroom sharpness with athletic freedom. Ultrasonically welded seams eliminate bulk while resisting coffee and rain.',
    imgPrimary: zeroSeamBlazer,
    imgHover: apexTechTrousers,
  },
  {
    id: 5,
    name: 'Solar-Weave Cropped Jacket',
    category: 'outerwear',
    categoryLabel: 'Outerwear',
    price: 365,
    tag: 'UPF 50+ Shield',
    spec: 'Mineral-Infused Reflective Lining · Heat Retention',
    desc: 'Boxy cropped silhouette lined with bio-ceramic yarns that reflect radiant body heat back toward your core without added weight.',
    imgPrimary: solarWeaveJacket,
    imgHover: aeroSculptTrench,
  },
  {
    id: 6,
    name: 'Pulse Ribbed Mock-Neck',
    category: 'knitwear',
    categoryLabel: 'Smart-Tech Knit',
    price: 195,
    tag: 'Micro-Airflow Zones',
    spec: 'Body-Mapped Ribbed Ventilation · Organic Silk Blend',
    desc: 'Engineered with open-knit heat release channels along the spine and underarms for effortless layering.',
    imgPrimary: merinoCarbonKnit,
    imgHover: zeroSeamBlazer,
  },
  {
    id: 7,
    name: 'Apex Articulated Trousers',
    category: 'tailored',
    categoryLabel: 'Kinetic Tailored',
    price: 260,
    tag: '4-Way Kinetic Drape',
    spec: 'Hidden Magnetic Belt · Gusseted Knee Articulation',
    desc: 'Pleated architectural trousers tailored with an invisible stretch waistband and water-beading Italian technical wool.',
    imgPrimary: apexTechTrousers,
    imgHover: strataModularOvershirt,
  },
  {
    id: 8,
    name: 'Strata Modular Overshirt',
    category: 'tailored',
    categoryLabel: 'Kinetic Tailored',
    price: 275,
    tag: 'Snap-In Liner Ready',
    spec: 'Graphene-Coated Ripstop · Concealed RFID Pocket',
    desc: 'Functions as a crisp structured shirt indoors or docks seamlessly into our outer shells for sub-zero expeditions.',
    imgPrimary: strataModularOvershirt,
    imgHover: aetherSmartParka,
  },
];

export const TECH_NODES: TechNode[] = [
  {
    id: 'collar',
    number: '01',
    label: '01. Thermo-Collar',
    title: 'Phase-Change Micro-Climate Collar',
    desc: 'Embedded bio-wax microcapsules absorb excess body heat when you step onto a warm train and release stored warmth the moment you exit into sub-zero wind.',
    stat1Label: 'Response Latency',
    stat1Value: '< 1.8 Seconds',
    stat2Label: 'Wash Durability',
    stat2Value: '150+ Cycles',
    top: '21%',
    left: '50%',
  },
  {
    id: 'membrane',
    number: '02',
    label: '02. Graphene Lattice',
    title: 'Conductive Graphene Thermal Matrix',
    desc: 'A single-atom-thick carbon lattice printed onto the interior lining redistributes warmth evenly across your chest and shoulders with zero bulk.',
    stat1Label: 'Thermal Gain',
    stat1Value: '+4.2°C Retention',
    stat2Label: 'Hydro Rating',
    stat2Value: '20,000mm Hydro',
    top: '39%',
    left: '40%',
  },
  {
    id: 'cuff',
    number: '03',
    label: '03. Kinetic Seal',
    title: 'Articulated Magnetic Storm Cuff',
    desc: 'Laser-cut neoprene-free wrist gaskets automatically seal around gloves or smartwatches with one-handed micro-magnets.',
    stat1Label: 'Seal Integrity',
    stat1Value: 'Zero Wind Ingress',
    stat2Label: 'Elasticity',
    stat2Value: '4-Way Stretch',
    top: '67%',
    left: '67%',
  },
];

export const VIDEO_CHAPTERS: VideoChapter[] = [
  {
    id: 'chapter-1',
    indexLabel: 'Chapter 01 · 0:24',
    duration: '0:24',
    title: 'Architectural Trench & Street Drape',
    caption: 'Chapter I: Urban Wind-Tunnel & Tailoring',
    src: 'https://videos.pexels.com/video-files/6069112/6069112-uhd_2560_1440_25fps.mp4',
    poster: aeroSculptTrench,
  },
  {
    id: 'chapter-2',
    indexLabel: 'Chapter 02 · 0:19',
    duration: '0:19',
    title: 'Studio Atelier & Tactile Weave Test',
    caption: 'Chapter II: Studio Atelier & Knit Elasticity',
    src: 'https://videos.pexels.com/video-files/5309381/5309381-uhd_2560_1440_25fps.mp4',
    poster: heroSmartAtelier,
  },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 101,
    name: 'Marcus Vance',
    initials: 'MV',
    garment: 'Aether-01 Smart Parka',
    rating: 5,
    fit: 'True to Size',
    date: '2 days ago',
    comment:
      'Wore this through sideways rain in London and straight onto a packed underground train. Zero overheating inside and water literally rolled off the sleeves like glass.',
  },
  {
    id: 102,
    name: 'Sora Takahashi',
    initials: 'ST',
    garment: 'Aero-Sculpt Trench Coat',
    rating: 5,
    fit: 'True to Size',
    date: '1 week ago',
    comment:
      'The drape feels like high couture, yet it packs into my carry-on without a single crease. The magnetic storm placket is effortless.',
  },
  {
    id: 103,
    name: 'Julian Mercer',
    initials: 'JM',
    garment: 'Kinetic Merino-Carbon Knit',
    rating: 5,
    fit: 'Runs Slim',
    date: '2 weeks ago',
    comment:
      'No shoulder seams means zero friction under a backpack or blazer. Easily the most breathable knitwear I own.',
  },
  {
    id: 104,
    name: 'Camille Laurent',
    initials: 'CL',
    garment: 'Zero-Seam Tailored Blazer',
    rating: 4,
    fit: 'True to Size',
    date: '3 weeks ago',
    comment:
      'Incredibly sharp silhouette. I spilled espresso on the lapel before a client pitch and wiped it clean with a napkin with no trace left.',
  },
];
