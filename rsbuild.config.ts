import { createRsbuild, defineConfig,loadEnv } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';


const { publicVars } = loadEnv({
  prefixes: ['PUBLIC_'],
  cwd: process.cwd(),
})

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [
    pluginReact({
      reactCompiler: true,
    }),
    pluginTailwindcss(),
  ],
  html: {
    title: 'Marcelle Weaver',
  },
  source: {
    define: {
       ...publicVars,
    },
  },


});
const rsbuild = await createRsbuild({
  loadEnv: true, // enables automatic .env loading
})
import { resolve } from 'path'

