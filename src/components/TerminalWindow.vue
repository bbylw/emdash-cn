<template>
  <div class="terminal relative">
    <div class="terminal-header">
      <span class="terminal-dot" style="background: #ff5f57;"></span>
      <span class="terminal-dot" style="background: #febc2e;"></span>
      <span class="terminal-dot" style="background: #28c840;"></span>
      <span v-if="title" class="ml-2 text-[11px] text-[var(--color-text-muted)] font-mono">{{ title }}</span>
      <span class="ml-auto text-[10px] text-[var(--color-text-muted)] font-mono" v-if="lang">{{ lang }}</span>
    </div>
    <div class="terminal-body">
      <pre><code v-html="highlighted"></code></pre>
    </div>
    <button class="copy-btn" :class="{ copied }" @click="copyCode">
      {{ copied ? '已复制' : '复制' }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
  code: string
  title?: string
  lang?: string
}>(), {
  title: '',
  lang: 'bash',
})

const copied = ref(false)
const highlighted = computed(() => highlightCode(props.code, props.lang))

function copyCode() {
  navigator.clipboard.writeText(props.code).then(() => {
    copied.value = true
    setTimeout(() => { copied.value = false }, 1500)
  })
}

function replaceText(
  html: string,
  regex: RegExp,
  replacement: string,
): string {
  return html
    .split(/(<span[^>]*>|<\/span>)/g)
    .map((part) => (part.startsWith('<span') || part === '</span>' ? part : part.replace(regex, replacement)))
    .join('')
}

function highlightCode(code: string, lang: string): string {
  const escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  if (lang === 'bash' || lang === 'shell' || lang === 'sh') {
    return escaped
      .split('\n')
      .map((line) => {
        if (line.trim().startsWith('#')) return `<span class="tok-comment">${line}</span>`
        const cmdMatch = line.match(/^(\s*)(npm|npx|pnpm|yarn|bun|node|git|wrangler|cd|emdash|emdash-plugin|cat|docker|export|ENV)\s(.*)$/)
        if (cmdMatch) return `<span>${cmdMatch[1]}<span class="tok-func">${cmdMatch[2]}</span> ${cmdMatch[3]}</span>`
        const promptMatch = line.match(/^(\s*)\$\s(.*)$/)
        if (promptMatch) return `<span>${promptMatch[1]}<span class="tok-comment">$</span> ${promptMatch[2]}</span>`
        return `<span class="tok-plain">${line}</span>`
      })
      .join('\n')
  }

  if (lang === 'typescript' || lang === 'ts' || lang === 'javascript' || lang === 'js') {
    let result = escaped
    result = result.replace(/(\/\/.*$)/gm, '<span class="tok-comment">$1</span>')
    result = replaceText(result, /(["'`])((?:\\.|(?!\1).)*)\1/g, '<span class="tok-string">$1$2$1</span>')
    result = replaceText(result, /\b(import|export|from|default|const|let|var|function|async|await|return|if|else|for|while|class|extends|interface|type|enum|new|typeof|void|satisfies|as|in|of|try|catch|throw|true|false|null|undefined)\b/g, '<span class="tok-keyword">$1</span>')
    result = replaceText(result, /\b([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(/g, '<span class="tok-func">$1</span>(')
    result = replaceText(result, /\b(\d+\.?\d*)\b/g, '<span class="tok-number">$1</span>')
    return result
  }

  if (lang === 'json') {
    let result = escaped
    result = replaceText(result, /(["'])([^"']*)\1(\s*:)/g, '<span class="tok-attr">$1$2$1</span>$3')
    result = replaceText(result, /:\s*(["'])([^"']*)\1/g, ': <span class="tok-string">$1$2$1</span>')
    result = replaceText(result, /\b(true|false|null)\b/g, '<span class="tok-keyword">$1</span>')
    result = replaceText(result, /\b(\d+\.?\d*)\b/g, '<span class="tok-number">$1</span>')
    return result
  }

  if (lang === 'astro' || lang === 'html') {
    let result = escaped
    result = replaceText(result, /(&lt;\/?)([a-zA-Z][a-zA-Z0-9-]*)/g, '$1<span class="tok-tag">$2</span>')
    result = replaceText(result, /([a-zA-Z-]+)=(&quot;|")/g, '<span class="tok-attr">$1</span>=$2')
    result = replaceText(result, /(\{\{|\}\}|\{|\})/g, '<span class="tok-punct">$1</span>')
    return result
  }

  return escaped
}
</script>
