import { getCollection, getEntry } from "astro:content"
import type { Lang } from "@/i18n"

// Devolve os projetos em ordem, com os textos no idioma pedido.
// `entry` é o arquivo Markdown desse idioma, para renderizar o conteúdo.
export async function getProjects(lang: Lang) {
  const projects = await getCollection("projects")
  projects.sort((a, b) => a.data.order - b.data.order)

  return Promise.all(
    projects.map(async (project) => {
      if (lang === "pt") return { id: project.id, data: project.data, entry: project }

      const translation = await getEntry("projectsEn", project.id)
      if (!translation) throw new Error(`Falta a versão em inglês: ${project.id}/en.md`)
      return { id: project.id, data: { ...project.data, ...translation.data }, entry: translation }
    }),
  )
}
