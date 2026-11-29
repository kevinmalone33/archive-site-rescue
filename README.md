# Archive Site Rescue

A small user script that helps "rescue" pages that seem to be dead. The script looks for pages that appear like they're "dead" and offers an easy, one-click redirection to the Wayback Machine for historical page viewing.

## How it works

The script runs in the background of every page you open. After the page has finished loading, the script checks:

1. **The HTTP status code.** If the page returned `404` (not found) or `410` (gone), it's treated as a dead page.
2. **The page title.** If the title contains common phrasing like "page not found" or similar, the page is treated as dead.

If either of these signals match, the script shows a small overlay near the bottom-right of the page with a button to redirect to the Wayback Machine for the page you are currently viewing.

Currently, the script skips certain domains no matter what (like `archive.org` and `google.com`).

## Installation

1. Install Tampermonkey/Violentmonkey.
2. Paste the script contents into a new script.
3. Once added, the script is active immediately.
