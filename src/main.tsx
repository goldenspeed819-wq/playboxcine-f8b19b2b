import { createRoot } from "react-dom/client";

// Do not mount the catalogue, authentication or playback while the site is closed.
createRoot(document.getElementById("root")!).render(
  <main>
    <h1>Site indisponível</h1>
    <p>O Rynex Cine está fora do ar.</p>
  </main>,
);
