interface ImportMetaEnv {
  /** Clé d'accès Web3Forms (SPEC §7). Jamais écrite dans le code. */
  readonly PUBLIC_WEB3FORMS_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
