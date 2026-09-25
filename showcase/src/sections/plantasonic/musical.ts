import { psComponent, psSection } from '../../lib/plantasonic-ui';

export function renderPsMusical(): string {
  return psSection(
    'Musical Components',
    'The keys, and the badges that say what is playing: note, scale, chord, parameter.',
    [pianoKeyboard(), noteBadge(), scaleBadge(), chordBadge(), musicalParam()].join(''),
  );
}

function pianoKeyboard(): string {
  const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const keys = Array.from({ length: 17 }, (_, i) => {
    const n = names[(48 + i) % 12];
    const black = n.includes('#');
    return `<button type="button" class="ps-piano__key${black ? ' ps-piano__key--black' : ''}${i === 4 ? ' ps-piano__key--active' : ''}" aria-label="${n}${Math.floor((48 + i) / 12) - 1}">${black ? '' : n}</button>`;
  }).join('');
  return psComponent({
    name: 'Piano Keyboard',
    purpose: 'The keys. Seventeen from C3 to E4 is what fits a phone in portrait.',
    description: 'White keys flex equally; sharps overlap them at 58% height. Sharps are hardware black in both themes. --active is the primary green.',
    usage: 'ps-piano > ps-piano__key (+ --black, --active). Multi-touch, glide and velocity are app behaviour: pointer events + elementFromPoint.',
    tokens: ['--ds-color-surface-raised', '--ds-color-surface-stage', '--ds-color-primary'],
    a11y: ['Each key a button with the note name as aria-label', 'computer keyboard mapping in the app (a to ;)'],
  }, `<div class="ps-piano" role="group" aria-label="Keys, C3 to E4" style="height:9rem;max-width:34rem">${keys}</div>`);
}

function noteBadge(): string {
  return psComponent({ name: 'Note Badge', purpose: 'Display active or selected note.', description: 'Accent-colored note pill.', usage: 'ps-note-badge', tokens: ['--ds-color-text-accent'], a11y: ['Readable text, not color alone'] },
    `<span class="ps-note-badge">A4</span> <span class="ps-note-badge">F#3</span>`);
}

function scaleBadge(): string {
  return psComponent({ name: 'Scale Badge', purpose: 'Show active scale or mode.', description: 'Neutral scale label.', usage: 'ps-scale-badge', tokens: ['--ds-color-overlay-scrim-light'], a11y: ['Full scale name text'] },
    `<span class="ps-scale-badge">Dorian</span> <span class="ps-scale-badge">Minor Pentatonic</span>`);
}

function chordBadge(): string {
  return psComponent({ name: 'Chord Badge', purpose: 'Display detected or selected chord.', description: 'Chord name pill.', usage: 'ps-chord-badge', tokens: ['--ds-color-surface-card'], a11y: ['Chord name as text'] },
    `<span class="ps-chord-badge">Cm7</span> <span class="ps-chord-badge">Gsus4</span>`);
}

function musicalParam(): string {
  return psComponent({ name: 'Musical Parameter Display', purpose: 'Show music-theory parameter with label.', description: 'Label + mono value stack.', usage: 'ps-musical-param', tokens: ['--ds-font-family-mono'], a11y: ['label associated via structure'] },
    `<div class="ps-musical-param"><span class="ps-musical-param__label">Root</span>Db</div>`);
}
