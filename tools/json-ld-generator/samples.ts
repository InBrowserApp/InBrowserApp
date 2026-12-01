import type { Article, Crumb, Organization } from "./core/markup"

export const emptyOrganization: Organization = {
  organizationName: "",
  websiteUrl: "",
  logoUrl: "",
  profiles: "",
}
export const sampleOrganization: Organization = {
  organizationName: "Example Studio",
  websiteUrl: "https://example.com/",
  logoUrl: "https://example.com/logo.png",
  profiles: "https://social.example/studio",
}

export const emptyArticle: Article = {
  articleKind: "Article",
  headline: "",
  pageUrl: "",
  imageUrl: "",
  authorKind: "Person",
  authorName: "",
  authorUrl: "",
  published: "",
  modified: "",
}
export const sampleArticle: Article = {
  articleKind: "BlogPosting",
  headline: "A guide to responsive layouts",
  pageUrl: "https://example.com/guides/responsive-layouts",
  imageUrl: "https://example.com/images/layouts.png",
  authorKind: "Person",
  authorName: "Avery Chen",
  authorUrl: "https://example.com/authors/avery-chen",
  published: "2026-04-02",
  modified: "2026-04-18",
}

export const emptyCrumbs: Crumb[] = [
  { name: "", url: "" },
  { name: "", url: "" },
]
export const sampleCrumbs: Crumb[] = [
  { name: "Home", url: "https://example.com/" },
  { name: "Guides", url: "https://example.com/guides" },
  { name: "Responsive layouts", url: "" },
]
