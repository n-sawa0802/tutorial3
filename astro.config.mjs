// @ts-check
import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";

// https://astro.build/config
export default defineConfig({
  site: "https://example.com",
  integrations: [preact()]
});

// astro.config.mjs

// import { defineConfig } from 'astro/config';
// import relativeLinks from 'astro-relative-links';

// export default defineConfig({
//   // ...
//   integrations: [relativeLinks()],
// });