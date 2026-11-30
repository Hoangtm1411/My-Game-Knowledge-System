import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration — Knowledge System
 * Khi có bảng màu chính thức, chỉnh mục `theme.colors` bên dưới.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Knowledge System",
    pageTitleSuffix: " · Digital Garden",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "vi-VN",
    baseUrl: "hoangtm1411.github.io/My-Game-Knowledge-System/quartz",
    ignorePatterns: [
      "private",
      "templates",
      ".obsidian",
      "99-Files/Template",
    ],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Be Vietnam Pro",
        body: "Inter",
        code: "JetBrains Mono",
      },
      colors: {
        // Thang xám trung tính (mockup) — thay màu thương hiệu sau
        lightMode: {
          light: "#fafafa",
          lightgray: "#e4e4e7",
          gray: "#a1a1aa",
          darkgray: "#3f3f46",
          dark: "#18181b",
          secondary: "#3f3f46",
          tertiary: "#71717a",
          highlight: "rgba(113, 113, 122, 0.12)",
          textHighlight: "#fef08a88",
        },
        darkMode: {
          light: "#040b07",
          lightgray: "#122b1e",
          gray: "#497a60",
          darkgray: "#b8e6cb",
          dark: "#e6faee",
          secondary: "#34e88e",
          tertiary: "#facc15",
          highlight: "rgba(52, 232, 142, 0.14)",
          textHighlight: "rgba(250, 204, 21, 0.25)",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
