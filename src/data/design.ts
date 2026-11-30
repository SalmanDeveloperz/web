// ─────────────────────────────────────────────────────────────────────────────
// Site design. Every design shows the same content from this folder; only the
// look changes (type, colour, texture, a few decorations).
//
// ▶ To change what visitors see, edit `defaultDesign` below and push.
//
// To preview another design on the live site without changing it for anyone
// else (the choice is saved in your browser only):
//   • terminal on the home page:   design blueprint    · design reset
//   • developer tools (ctrl + `):  Theme tab → Design
//   • any URL:                     /?design=notebook   · /?design=default
// The `design` command is deliberately left out of `help`.
// ─────────────────────────────────────────────────────────────────────────────

export type DesignId = 'classic' | 'plain' | 'notes' | 'blueprint' | 'workspace' | 'notebook';

export const defaultDesign: DesignId = 'classic';

export const designs: { id: DesignId; name: string; blurb: string }[] = [
  { id: 'classic', name: 'Classic', blurb: 'Newsreader serif, six colour themes. The original.' },
  { id: 'plain', name: 'Plain Text', blurb: 'Reads like an IETF RFC. Monospace, numbered sections.' },
  { id: 'notes', name: 'Margin Notes', blurb: 'Tufte-style sidenotes. Every claim with its proof beside it.' },
  { id: 'blueprint', name: 'Blueprint', blurb: 'Engineering drawing on grid paper, with a title block.' },
  { id: 'workspace', name: 'Workspace', blurb: 'A tmux session. Panes, a status bar, Fira Code.' },
  { id: 'notebook', name: 'Field Notes', blurb: 'Grid-paper notebook with pen notes and taped-in proof.' },
];
