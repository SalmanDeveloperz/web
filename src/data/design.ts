// ─────────────────────────────────────────────────────────────────────────────
// Site design. Every design shows the same content from this folder; only the
// look changes (type, colour, texture, a few decorations).
//
// ▶ To change what visitors see, edit `defaultDesign` below and push.
//
// Anyone can switch designs from the palette button in the top bar. The
// choice is saved in their own browser; first-time visitors get the default.
// Other ways in:
//   • terminal on the home page:   design blueprint    · design reset
//   • developer tools (ctrl + `):  Theme tab → Design
//   • any URL:                     /?design=notebook   · /?design=default
// ─────────────────────────────────────────────────────────────────────────────

export type DesignId = 'classic' | 'plain' | 'notes' | 'blueprint' | 'workspace' | 'notebook' | 'kinetic';

export const defaultDesign: DesignId = 'notebook';

export const designs: { id: DesignId; name: string; blurb: string; swatch: [string, string] }[] = [
  { id: 'classic', name: 'Classic', blurb: 'Newsreader serif, six colour themes. The original.', swatch: ['#ffffff', '#0f5c4a'] },
  { id: 'plain', name: 'Plain Text', blurb: 'Reads like an IETF RFC. Monospace, numbered sections.', swatch: ['#fcfcfb', '#1d3fae'] },
  { id: 'notes', name: 'Margin Notes', blurb: 'Tufte-style sidenotes. Every claim with its proof beside it.', swatch: ['#f6f7f9', '#24408e'] },
  { id: 'blueprint', name: 'Blueprint', blurb: 'Engineering drawing on grid paper, with a title block.', swatch: ['#143d80', '#ffd166'] },
  { id: 'workspace', name: 'Workspace', blurb: 'A tmux session. Panes, a status bar, Fira Code.', swatch: ['#1b1a17', '#e8a33d'] },
  { id: 'notebook', name: 'Field Notes', blurb: 'Grid-paper notebook with pen notes and taped-in proof.', swatch: ['#f3f6f3', '#2a4bb8'] },
  { id: 'kinetic', name: 'Kinetic Poster', blurb: 'Giant variable type that reacts to the cursor.', swatch: ['#2433ff', '#ffe14d'] },
];
