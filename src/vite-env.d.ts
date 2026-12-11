/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_UNICORN_PROJECT_ID?: string
  readonly VITE_RIVE_SRC?: string
}
interface ImportMeta { readonly env: ImportMetaEnv }
