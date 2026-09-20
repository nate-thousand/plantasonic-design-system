export type Species = 'Seed' | 'Flowers' | 'Mold' | 'Bacteria';

export type World = {
  id: string;
  name: string;
  species: Species;
  glyph: string;
  tagline: string;
  description: string;
  tempo: number;
  density: 'sparse' | 'medium' | 'dense';
  mood: string[];
  featured?: boolean;
};

export const WORLDS: World[] = [
  {
    id: 'seed',
    name: 'Seed',
    species: 'Seed',
    glyph: '·',
    tagline: 'A single tone, waiting.',
    description:
      'The quietest world. One sine voice, a slow envelope, and long silences between notes. Seed is where every session starts: it establishes the room before anything grows in it.',
    tempo: 48,
    density: 'sparse',
    mood: ['still', 'warm', 'patient'],
    featured: true,
  },
  {
    id: 'bloom',
    name: 'Bloom',
    species: 'Flowers',
    glyph: '❀',
    tagline: 'Chords that open on the beat.',
    description:
      'Flowers voiced as slow, opening chords. Each note blooms over several seconds and decays into the next. The generator favours major intervals and keeps the register high and clear.',
    tempo: 72,
    density: 'medium',
    mood: ['bright', 'open', 'lyrical'],
    featured: true,
  },
  {
    id: 'fern',
    name: 'Fern',
    species: 'Flowers',
    glyph: '⌇',
    tagline: 'Unfurling arpeggios.',
    description:
      'A rolling arpeggio that unfolds fractal-style: each phrase is a smaller copy of the last. Fern sits in the mid register and stays out of the way of a lead voice.',
    tempo: 84,
    density: 'medium',
    mood: ['flowing', 'green', 'restless'],
  },
  {
    id: 'vine',
    name: 'Vine',
    species: 'Flowers',
    glyph: '∿',
    tagline: 'A melody that climbs.',
    description:
      'Long, legato lines that climb through the scale and wrap back around. Vine responds to velocity: play harder and it reaches higher before turning.',
    tempo: 66,
    density: 'sparse',
    mood: ['reaching', 'slow', 'melodic'],
  },
  {
    id: 'mycelium',
    name: 'Mycelium',
    species: 'Mold',
    glyph: '⁘',
    tagline: 'A network under the floor.',
    description:
      'Mold as substrate. Mycelium is a low, filtered drone with granular activity across the surface. It never states a note outright; it hints at one and moves on.',
    tempo: 40,
    density: 'dense',
    mood: ['dark', 'textured', 'subterranean'],
    featured: true,
  },
  {
    id: 'mutation',
    name: 'Mutation',
    species: 'Mold',
    glyph: '⌬',
    tagline: 'The preset that rewrites itself.',
    description:
      'Every eight bars Mutation swaps one parameter of its own patch: a filter mode, a ratio, a delay time. Nothing is ever quite the same twice, which is the point.',
    tempo: 96,
    density: 'dense',
    mood: ['unstable', 'metallic', 'curious'],
  },
  {
    id: 'coral',
    name: 'Coral',
    species: 'Bacteria',
    glyph: '∴',
    tagline: 'A swarm of tiny voices.',
    description:
      'Bacteria as particles. A note in becomes a swarm out: dozens of short grains scattered around the pitch, each with its own pan and decay. Coral is best played sparingly.',
    tempo: 110,
    density: 'dense',
    mood: ['shimmering', 'scattered', 'alive'],
  },
  {
    id: 'crystal',
    name: 'Crystal',
    species: 'Bacteria',
    glyph: '◇',
    tagline: 'Hard edges, cold light.',
    description:
      'The brightest world. Crystal uses ring modulation and a fast, sharp envelope. It cuts through a mix and pairs well with Seed underneath it.',
    tempo: 120,
    density: 'medium',
    mood: ['sharp', 'cold', 'clear'],
  },
];

export const SPECIES: Species[] = ['Seed', 'Flowers', 'Mold', 'Bacteria'];

export function findWorld(id: string | null): World | undefined {
  return WORLDS.find((w) => w.id === id);
}

export function related(world: World, count = 3): World[] {
  const same = WORLDS.filter((w) => w.id !== world.id && w.species === world.species);
  const others = WORLDS.filter((w) => w.id !== world.id && w.species !== world.species);
  return [...same, ...others].slice(0, count);
}
