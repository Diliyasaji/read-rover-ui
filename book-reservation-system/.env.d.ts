interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly GOOGLE_API_KEY:string;
  // add other env variables here if needed
}
 
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
 
 