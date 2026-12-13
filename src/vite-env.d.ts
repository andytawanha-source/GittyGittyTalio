/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CAL_LINK?: string
  readonly VITE_CAL_ORIGIN?: string
  readonly VITE_BOOKING_DURATION_MIN?: string
  readonly VITE_VSL_SRC?: string
  readonly VITE_VSL_POSTER?: string
  readonly VITE_META_PIXEL_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
