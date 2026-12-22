// Type declarations for CSS imports (global stylesheets and CSS modules).
// Normally these come from `expo/types` via the generated, gitignored
// `expo-env.d.ts`. Keeping a tracked copy here lets `tsc --noEmit` pass on a
// fresh checkout before the Expo dev server has generated that file.

declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.css';
