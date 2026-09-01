import { docBlock, doDontSpecimen, sectionHeader } from '../../lib/ui';

export function renderContentGuidelines(): string {
  return `
    ${sectionHeader('Content', 'Microcopy rules — casing, error messages, empty states, notifications, and button labels.', 'Foundations')}
    ${docBlock({
      purpose: 'Keep interface language as calm and precise as the visual system. Words are part of the instrument.',
      usage: 'Apply these formulas to every label, message, and state an application renders. When copy does not fit a formula, shorten the copy — not the formula.',
      dos: [
        'Write in plain language a performer can parse mid-set',
        'Lead with what the user can do next',
        'Keep technical values (BPM, dB, note names) in mono',
      ],
      donts: [
        'Blame the user or apologize theatrically ("Oops!")',
        'Use jargon where a plain word exists',
        'Let any message exceed the caps below',
      ],
    })}

    <h2 class="h5 mt-4 mb-3">Casing: mono labels vs sentence case</h2>
    <p class="small text-secondary" style="max-width:44rem">
      ALL-CAPS DM Mono (<code>ds-type-overline</code> / <code>ds-type-label</code>) is for <em>system annotations</em>:
      section overlines, parameter labels, state tags, table captions — short, technical, never a sentence.
      Sentence-case Helvetica is for everything a human reads as language: headings, body copy, messages, buttons.
    </p>
    ${doDontSpecimen(
      `<div class="ds-type-overline mb-1">Filter · Cutoff</div><h3 class="h6 mb-0">Shape the top end</h3>`,
      'Mono overline annotates; the Helvetica heading speaks.',
      `<h3 class="h6 text-uppercase mb-0" style="letter-spacing:0.08em">SHAPE THE TOP END OF YOUR SOUND</h3>`,
      'Never set sentences in all-caps — uppercase is an annotation style, not a voice.',
    )}

    <h2 class="h5 mt-4 mb-3">Error messages</h2>
    <p class="small text-secondary" style="max-width:44rem">
      Formula: <strong>what happened + next action</strong>. Plain words, no blame, no "oops", no error codes in the first line.
    </p>
    ${doDontSpecimen(
      `<div class="ps-banner ps-banner--error small">MIDI device disconnected. Reconnect the cable or choose another device in Settings.</div>`,
      'States the fact, then the next action.',
      `<div class="ps-banner ps-banner--error small">Oops! Something went wrong :( Error 0x80CC01.</div>`,
      'Apology theater, no fact, no action, code first.',
    )}

    <h2 class="h5 mt-4 mb-3">Empty states</h2>
    <p class="small text-secondary" style="max-width:44rem">
      Formula: <strong>what's missing + one primary action</strong>. One sentence, one button.
    </p>
    ${doDontSpecimen(
      `<div class="ps-empty-state p-4"><div class="ps-empty-state__title">No presets yet</div><p class="small mb-3">Saved presets appear here.</p><button type="button" class="btn btn-primary btn-sm">Save preset</button></div>`,
      'Names the gap, offers exactly one primary action.',
      `<div class="ps-empty-state p-4"><div class="ps-empty-state__title">Nothing to see here!</div><p class="small mb-3">Maybe try creating something, importing, or browsing the library?</p><button type="button" class="btn btn-outline-secondary btn-sm me-1">Create</button><button type="button" class="btn btn-outline-secondary btn-sm me-1">Import</button><button type="button" class="btn btn-outline-secondary btn-sm">Browse</button></div>`,
      'Cute filler plus three competing actions — no clear next step.',
    )}

    <h2 class="h5 mt-4 mb-3">Notifications</h2>
    <p class="small text-secondary" style="max-width:44rem">
      Cap: <strong>two lines, verb-first</strong>. A notification reports a completed or required action — it is not a paragraph.
    </p>
    ${doDontSpecimen(
      `<div class="ps-notification small">Saved "Warm Dusk" to your presets.</div>`,
      'Verb-first, one line, done.',
      `<div class="ps-notification small">Hey! Just letting you know that the preset you were working on, "Warm Dusk", has now been successfully saved into your personal presets collection where you can find it later.</div>`,
      'Four lines of throat-clearing for a one-line fact.',
    )}

    <h2 class="h5 mt-4 mb-3">Button labels</h2>
    <p class="small text-secondary" style="max-width:44rem">
      Rule: <strong>a verb, one to two words, no punctuation</strong>. The label is the action.
    </p>
    ${doDontSpecimen(
      `<button type="button" class="btn btn-primary btn-sm me-2">Save preset</button><button type="button" class="btn btn-outline-secondary btn-sm">Cancel</button>`,
      'Verb-first, specific, terse.',
      `<button type="button" class="btn btn-primary btn-sm me-2">Click here to save your preset!</button><button type="button" class="btn btn-outline-secondary btn-sm">No thanks…</button>`,
      'Instructions, punctuation, and personality do not belong on buttons.',
    )}`;
}
