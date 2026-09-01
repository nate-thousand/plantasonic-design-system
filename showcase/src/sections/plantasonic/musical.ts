import { psComponent, psSection } from '../../lib/plantasonic-ui';

export function renderPsMusical(): string {
  return psSection(
    'Musical',
    'Note, scale, chord, and keyboard reference UI.',
    [pianoKeyboard(), noteBadge(), scaleBadge(), chordBadge(), musicalParam()].join(''),
    'Components · Instrument',
  );
}

function pianoKeyboard(): string {
  return psComponent({
    name: 'Piano Keyboard',
    purpose: 'Visual piano layout for note input and note display.',
    description: 'Compact octave reference with white/black keys; active keys light with the primary accent.',
    usage: 'Compose ps-piano with ps-piano__key and --black / --active modifiers. Applications wire note-on/off.',
    tokens: ['--ds-color-surface-raised', '--ds-color-surface-sunken', '--ds-color-primary'],
    a11y: ['each key is a button with a note-name aria-label (C4, C#4)', 'roving tabindex with arrow-key movement', 'Enter/Space plays the focused key'],
    dos: [
      'Light active keys with the primary green — played notes are the one place green sings',
      'Keep black keys visually recessed (sunken surface) so the octave shape reads at small sizes',
      'Give every key its full note name including octave in the aria-label',
    ],
    donts: [
      'Print note letters on every key at small sizes — the keyboard shape is the label',
      'Use the keyboard as decoration — if it does not play or display notes, remove it',
    ],
  }, `<div class="ps-piano" role="group" aria-label="One octave"><button type="button" class="ps-piano__key ps-piano__key--active" aria-label="C4">C</button><button type="button" class="ps-piano__key ps-piano__key--black" aria-label="C sharp 4"></button><button type="button" class="ps-piano__key" aria-label="D4">D</button><button type="button" class="ps-piano__key ps-piano__key--black" aria-label="D sharp 4"></button><button type="button" class="ps-piano__key" aria-label="E4">E</button><button type="button" class="ps-piano__key" aria-label="F4">F</button><button type="button" class="ps-piano__key ps-piano__key--black" aria-label="F sharp 4"></button><button type="button" class="ps-piano__key" aria-label="G4">G</button></div>`);
}

function noteBadge(): string {
  return psComponent({
    name: 'Note Badge',
    purpose: 'Display the active or selected note as a compact pill.',
    description: 'Accent-colored note pill with the note name as text.',
    usage: 'Use in HUDs and inspectors to echo what the piano or MIDI input reports.',
    tokens: ['--ds-color-text-accent'],
    a11y: ['note name is readable text — never color-coded pitch'],
    dos: [
      'Include the octave (A4, not A) whenever the register matters',
      'Limit to the handful of currently sounding notes — a wall of badges is noise',
    ],
    donts: [
      'Make note badges clickable without an obvious action — badges are readouts by default',
    ],
  }, `<span class="ps-note-badge">A4</span> <span class="ps-note-badge">F#3</span>`);
}

function scaleBadge(): string {
  return psComponent({
    name: 'Scale Badge',
    purpose: 'Show the active scale or mode as quiet context.',
    description: 'Neutral-surface scale label — deliberately less prominent than note badges.',
    usage: 'Place near the piano or in the top bar context area.',
    tokens: ['--ds-color-overlay-scrim-light', '--ds-color-text-secondary'],
    a11y: ['full scale name as text ("Minor Pentatonic", not "m.pent")'],
    dos: [
      'Spell the scale name out — abbreviations save pixels and cost comprehension',
      'Keep the badge neutral-surfaced; scale is context, notes are events',
    ],
    donts: [
      'Color-code scales — there is no shared mapping from color to mode',
    ],
  }, `<span class="ps-scale-badge">Dorian</span> <span class="ps-scale-badge">Minor Pentatonic</span>`);
}

function chordBadge(): string {
  return psComponent({
    name: 'Chord Badge',
    purpose: 'Display a detected or selected chord by name.',
    description: 'Chord-name pill on the card surface.',
    usage: 'Use for chord detection readouts and chord-memory slots.',
    tokens: ['--ds-color-surface-card'],
    a11y: ['chord symbol as text; expand ambiguous symbols in aria-label ("C minor 7")'],
    dos: [
      'Use standard chord symbols (Cm7, Gsus4) — performers read them natively',
      'Give screen readers the expanded name via aria-label when the symbol uses glyphs',
    ],
    donts: [
      'Guess enharmonics inconsistently — pick a spelling policy per key and stick to it',
    ],
  }, `<span class="ps-chord-badge">Cm7</span> <span class="ps-chord-badge">Gsus4</span>`);
}

function musicalParam(): string {
  return psComponent({
    name: 'Musical Parameter Display',
    purpose: 'Label + value stack for music-theory parameters.',
    description: 'Mono value under an uppercase label — the vertical sibling of the parameter chip.',
    usage: 'Use in inspector columns where several theory parameters stack (root, scale, octave).',
    tokens: ['--ds-font-family-mono', '--ds-color-text-muted'],
    a11y: ['label associated by structure — the label element precedes the value'],
    dos: [
      'Stack label above value so columns of parameters align on the left edge',
      'Keep values terse (Db, +7, 4) — the label carries the meaning',
    ],
    donts: [
      'Mix this vertical pattern with inline chips in one column — pick one rhythm per panel',
    ],
  }, `<div class="ps-musical-param"><span class="ps-musical-param__label">Root</span>Db</div>`);
}
