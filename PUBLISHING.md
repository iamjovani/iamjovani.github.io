# Publishing Architecture Posts (Portfolio-First Workflow)

Publish the full long-form Architecture Decision Record (ADR) on `iamjovani.github.io` first, then share a short summary + link on LinkedIn.

## Steps to Publish a New ADR

1. **Export your diagram**
   - Save the exported PNG and `.drawio` source in `images/adr/`, e.g.:
     - `images/adr/adr-004-topic.png`
     - `images/adr/adr-004-topic.drawio`

2. **Create the ADR page from the template**
   - Copy `adr-template.html` to `adr-004-topic.html`.
   - Fill in:
     - Title, meta description, canonical URL, and `og:image` (so LinkedIn link previews automatically show your architecture diagram).
     - Context & diagram caption.
     - 3-part Architectural Decision breakdown.
     - Alternatives & Trade-offs (what you rejected and why).
     - Security & Well-Architected checks.

3. **Register it in `adr.html`**
   - Add one row at the top of the table and one summary card in `adr.html`.
   - If it is a flagship post, update the featured link on `index.html`.

4. **Preview and push**
   - Preview locally: `python3 -m http.server 8765`
   - Commit and push to `origin/master`.

5. **Syndicate to LinkedIn**
   - Post the diagram PNG + a concise 5-line takeaway on LinkedIn with a link to `https://iamjovani.github.io/adr-004-topic.html` for the full breakdown.
   - Once posted, optionally add the LinkedIn URL back to the ADR page's "Discuss on LinkedIn" button.
