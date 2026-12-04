export type DocBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'code'; code: string; lang?: string; title?: string }
  | { type: 'note'; text: string; tone?: 'info' | 'warn'; title?: string }
  | { type: 'table'; headers: string[]; rows: string[][] }

export interface DocSection {
  slug: string
  title: string
  description: string
  subgroup?: string
  blocks: DocBlock[]
}

export interface DocGroup {
  label: string
  sections: DocSection[]
}
