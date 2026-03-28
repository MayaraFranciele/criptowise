/// <reference types="vite/client" />

declare interface ImportMetaEnv {
  readonly VITE_WINDMILL_URL: string;
  readonly VITE_WINDMILL_TOKEN: string;
  readonly VITE_WINDMILL_WORKSPACE: string;
  readonly VITE_WINDMILL_WORKFLOW: string;
}

declare interface ImportMeta {
  readonly env: ImportMetaEnv;
}
