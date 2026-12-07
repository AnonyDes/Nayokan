import manifestJson from "@/ui/media/products-manifest.json";

// Product showcase content for /products. Photos and clips are Nayokan's own
// (supplied 25 Nov 2026), optimised by scripts/optimize-products.mjs and
// scripts/encode-product-videos.sh.
//
// Copy states only what the footage shows or the sources say
// (docs/content/vti-programmes-source-matrix.md). Not published until Nayokan
// confirms them: what NAMACS stands for, brick dimensions and strength,
// prices, output, and the centre's address (docs/content-gaps.md).

type Manifest = Record<string, { width: number; height: number; variants: { w: number }[] }>;
const MANIFEST = manifestJson as Manifest;

export interface ProductPhoto {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export interface ProductClip {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  /** Clips with sound show player controls and never autoplay. */
  sound?: boolean;
}

export function photo(name: string, alt: string, caption?: string): ProductPhoto {
  const entry = MANIFEST[name];
  if (!entry) throw new Error(`Unknown product photo: ${name}`);
  const url = (w: number) => `/assets/photos/products/${name}-${w}.webp`;
  const widths = entry.variants.map((v) => v.w);
  return {
    src: url(widths[Math.min(1, widths.length - 1)]),
    srcSet: widths.map((w) => `${url(w)} ${w}w`).join(", "),
    width: entry.width,
    height: entry.height,
    alt,
    caption,
  };
}

const PORTRAIT = { width: 480, height: 854 };
function clip(
  name: string,
  label: string,
  opts: { landscape?: boolean; sound?: boolean; size?: { width: number; height: number } } = {},
): ProductClip {
  const size = opts.size ?? (opts.landscape ? { width: 854, height: 480 } : PORTRAIT);
  return {
    src: `/assets/video/products/${name}.mp4`,
    poster: `/assets/video/products/${name}.webp`,
    ...size,
    label,
    sound: opts.sound,
  };
}

// ---------------------------------------------------------------------------
// NAMACS — brick production centre
// ---------------------------------------------------------------------------

export const namacs = {
  slug: "namacs",
  name: "NAMACS",
  kind: "Brick production centre",
  summary:
    "Compressed earth bricks made from local soil: screened, mixed, pressed and stacked on site, under one roof with the people learning the trade.",
  hero: clip("namacs-press-line", "The NAMACS production shed: earth is screened, fed into the presses and stacked."),
  cover: photo("namacs-press-shed", "Workers at a brick press under the open-sided NAMACS production shed, with bricks stacked behind."),
  brick: photo("namacs-brick", "A single compressed earth brick with two round holes, standing on a wooden bench."),
  brickViews: photo(
    "namacs-brick-views",
    "Product sheet showing the NAMACS brick from the front, back and both sides.",
    "The brick from four sides: two round cores, flat faces and square edges.",
  ),
  // How a brick is made, as filmed on site.
  steps: [
    {
      title: "Dig and screen",
      text: "Red earth is dug on site and shovelled through a sloping screen, so only fine soil goes on to the mix.",
      clips: [clip("namacs-digging", "Soil being dug and thrown onto the screen."), clip("namacs-screening", "A worker shovelling soil through the screen.")],
    },
    {
      title: "Mix",
      text: "The screened soil is mixed with cement by hand until the blend is even, then barrowed to the presses.",
      clips: [clip("namacs-cement", "Cement being opened over the soil pile."), clip("namacs-mixing", "Soil and cement being turned together with shovels.")],
    },
    {
      title: "Press",
      text: "The mix goes into the hopper of a manual press. One pull of the lever compresses it into a brick.",
      clips: [clip("namacs-press-loading", "The press hopper being loaded with mix."), clip("namacs-wheelbarrow", "Mix being loaded into a wheelbarrow for the presses.")],
    },
    {
      title: "Stack",
      text: "Fresh bricks are carried straight from the press and stacked in rows under the roof, out of the sun and rain.",
      clips: [clip("namacs-stacking", "Fresh bricks being carried and stacked."), clip("namacs-stock", "A walk along the finished stacks.")],
    },
    {
      title: "Build",
      text: "Finished bricks are laid course by course into walls.",
      clips: [clip("namacs-laying", "A course of bricks being laid against a timber wall.")],
    },
  ],
  training: {
    room: photo("namacs-training-room", "Trainees in high-visibility vests at wooden desks while an instructor holds up a brick."),
    instructor: photo("namacs-training-instructor", "An instructor explaining a brick to trainees seated at desks."),
    clip: clip("namacs-class-wide", "A class in the NAMACS training room.", { landscape: true }),
  },
  team: clip("namacs-team", "The NAMACS team on site (with sound).", { sound: true }),
  gallery: [
    photo("namacs-quality-check", "A team member holding a brick up for inspection in front of tall stacks."),
    photo("namacs-press-team", "Two workers operating a brick press, with screened soil and cement around them."),
    photo("namacs-stack", "A tall, neat stack of finished bricks under the shed roof."),
    photo("namacs-soil-prep", "Two workers shovelling red soil beside the screen."),
    photo("namacs-screening", "A worker in green boots at the soil screen."),
    photo("namacs-brick-close", "Close-up of a brick showing its two round cores."),
    photo("namacs-site", "The site outside the shed: red earth, green growth and the training building."),
    photo("namacs-stack-2", "Another stack of bricks, several metres long, under the roof."),
  ],
  siteClip: clip("namacs-site-walk", "A walk across the yard to the presses and stacks."),
  classClip: clip("namacs-class", "Trainees in the classroom."),
};

// ---------------------------------------------------------------------------
// Agri Business
// ---------------------------------------------------------------------------

export const agri = {
  slug: "agri-business",
  name: "Agri Business",
  kind: "Processed and packed foods",
  summary:
    "Cameroonian foods, cleaned, prepared and vacuum-packed so they keep, travel and sell: leafy greens, beans and dry foods, and leaf-wrapped specialities.",
  cover: photo("agri-beans", "Two vacuum-sealed bags of dried beans on a wooden table."),
  // Cropped to remove the black bars in the source (480x696).
  hero: clip("agri-maize-beans", "Maize and beans being poured into a tray before packing.", { size: { width: 480, height: 696 } }),
  products: [
    {
      name: "Leafy greens",
      text: "Washed and chopped greens, sealed in clear bags so the buyer sees what they get.",
      photo: photo("agri-greens", "A vacuum-sealed bag of chopped green leaves beside a tray of the same leaves."),
    },
    {
      name: "Beans and dry foods",
      text: "Sorted dried beans in heavy vacuum bags, ready for storage and transport.",
      photo: photo("agri-beans", "Two vacuum-sealed bags of dried beans on a wooden table."),
    },
    {
      name: "Leaf-wrapped specialities",
      text: "Traditional foods wrapped in leaves, sealed in batches with their own label.",
      photo: photo("agri-leaf-wrapped", "Rows of leaf-wrapped food parcels on a tray, with sealed and labelled bags behind."),
    },
    {
      name: "Prepared foods",
      text: "Cleaned and prepared ingredients, vacuum-packed in large bags.",
      photo: photo("agri-packed", "A large vacuum-sealed bag of prepared food pieces."),
    },
  ],
};

export const PRODUCTS = [namacs, agri] as const;
