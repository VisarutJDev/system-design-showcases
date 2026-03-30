import type { Highlighter } from 'shiki'

let highlighterPromise: Promise<Highlighter> | null = null

export async function getHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = import('shiki').then(({ createHighlighter }) =>
      createHighlighter({
        themes: ['github-dark-dimmed'],
        langs: ['typescript', 'javascript', 'go', 'python', 'bash', 'sql', 'yaml', 'json', 'dockerfile', 'tsx', 'jsx'],
      })
    ) as Promise<Highlighter>
  }
  return highlighterPromise
}
