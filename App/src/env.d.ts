/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  // añade aquí otras variables de entorno que uses, por ejemplo:
  // readonly VITE_SOME_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
