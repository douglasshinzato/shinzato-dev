import { en } from "@/i18n/en"
import { pt } from "@/i18n/pt"

export const texts = { pt, en }
export type Lang = keyof typeof texts

// O português fica na raiz (/about) e o inglês em /en (/en/about)
export const langPaths = [
  { params: { lang: undefined }, props: { lang: "pt" as Lang } },
  { params: { lang: "en" }, props: { lang: "en" as Lang } },
]

const EN_PREFIX = /^\/en(?=\/|$)/

export const getLang = (url: URL): Lang => (EN_PREFIX.test(url.pathname) ? "en" : "pt")

// Endereço da mesma página no idioma pedido: "/about" vira "/en/about" e vice-versa
export function localizePath(path: string, lang: Lang) {
  const base = path.replace(EN_PREFIX, "") || "/"
  if (lang === "pt") return base
  return base === "/" ? "/en" : `/en${base}`
}
