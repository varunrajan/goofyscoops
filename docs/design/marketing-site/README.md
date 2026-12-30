# Marketing site board source

Markup of the Claude Design canvas "GoofyScoops marketing site" (2026-12-30), one file per frame that ships in this release. These files are the board's source, not runnable pages. They need the canvas's runtime, and they use the design system's `gs-*` classes. Read them for exact copy, sizes and colours; build from [`specs/marketing-site-handoff.md`](../../../specs/marketing-site-handoff.md).

| File | Frame |
|---|---|
| `Main.dc.html` | `/`, the landing page |
| `Privacy.dc.html` | `/privacy` |
| `Support.dc.html` | `/support` |
| `SiteHeader.dc.html` | Sticky header (props: `signedIn`, `current`) |
| `SiteFooter.dc.html` | Footer |
| `InstallGuide.dc.html` | The iPhone / Android install steps |
| `WaitlistForm.dc.html` | The waitlist form and its states (`preview` prop) |

`{{…}}` holes, `<sc-if>`, `<sc-for>` and `<dc-import>` are the canvas's template syntax. The logic behind them is in the `<script data-dc-script>` block at the bottom of each file.

The About page, the mobile wrappers and the canvas's own notes boards aren't included.
