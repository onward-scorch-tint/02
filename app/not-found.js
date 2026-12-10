import { localPath } from "../lib/site";

export default function NotFound() {
  return (
    <main className="container not-found">
      <span className="eyebrow">404 / NOT FOUND</span>
      <h1>This page is<br /><em>out of the edition.</em></h1>
      <p>The story may have moved, or the address may be incorrect.</p>
      <a href={localPath("/")}>Return to the front page ↗</a>
    </main>
  );
}
