<template>
  <div class="pt-14">
    <section class="px-4 sm:px-6 lg:px-8 pt-10 pb-12 max-w-[1400px] mx-auto">
      <div class="flex items-center gap-2 mb-4" v-reveal="0">
        <span class="font-display font-bold text-lg text-[var(--color-accent)] leading-none">—</span>
        <span class="eyebrow">快速开始</span>
      </div>
      <h1 class="font-display font-bold text-[2.25rem] sm:text-4xl tracking-tight leading-[1.05] mb-5" v-reveal="1">
        从安装到发布<br />
        <span class="text-[var(--color-accent)]">你的第一篇文章</span>
      </h1>
      <p class="text-base text-[var(--color-text-secondary)] leading-relaxed max-w-xl" v-reveal="2">
        本指南带你完成 EmDash 站点的创建：安装、配置、后台设置向导、发布内容，以及配置文件详解。
      </p>
    </section>

    <EmDashDivider />

    <!-- Prerequisites -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="前置条件" title="你需要准备什么" v-reveal="0" />
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <SpotlightCard v-for="(req, i) in prerequisites" :key="req.title" v-reveal="i">          <div class="flex items-center gap-2 mb-2">
            <span class="font-mono text-xs text-[var(--color-accent)]">{{ req.icon }}</span>
            <span class="text-[var(--color-border)]">—</span>
          </div>
          <h3 class="font-display font-semibold text-sm mb-1">{{ req.title }}</h3>
          <p class="text-[13px] text-[var(--color-text-secondary)]">{{ req.desc }}</p>
        </SpotlightCard>
      </div>
    </section>

    <EmDashDivider />

    <!-- Create Project -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="创建项目" title="一键创建 EmDash 站点" v-reveal="0" />
      <div class="flex gap-2 mb-4" v-reveal="1">
        <button
          v-for="pm in ['npm', 'pnpm', 'yarn', 'bun']"
          :key="pm"
          class="px-3 py-1 text-[11px] font-mono rounded transition-colors"
          :class="activePM === pm ? 'bg-[var(--color-elevated)] text-[var(--color-accent)] border border-[var(--color-accent)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] border border-transparent'"
          @click="activePM = pm"
        >{{ pm }}</button>
      </div>
      <div v-reveal="2">
        <TerminalWindow title="Terminal" lang="bash" :code="createCmd" />
      </div>
    </section>

    <EmDashDivider />

    <!-- Dev Server -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="开发服务器" title="启动开发服务器" v-reveal="0" />
      <div class="space-y-3" v-reveal="1">
        <div v-for="(step, i) in devSteps" :key="i">
          <div class="flex items-center gap-2 mb-1.5">
            <span class="font-mono text-[11px] text-[var(--color-accent)]">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="text-[13px] text-[var(--color-text-primary)] font-medium">{{ step.title }}</span>
          </div>
          <TerminalWindow title="Terminal" lang="bash" :code="step.cmd" />
        </div>
      </div>
      <div class="mt-4 rounded-md border border-[var(--color-brand)]/20 bg-[var(--color-brand)]/5 p-3 flex items-start gap-2.5" v-reveal="3">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" stroke-width="2" class="mt-0.5 flex-shrink-0"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
        <p class="text-[13px] text-[var(--color-text-secondary)]">
          在浏览器中打开 <code class="text-[var(--color-brand)] font-mono">http://localhost:4321</code> 查看你的站点。
        </p>
      </div>
    </section>

    <EmDashDivider />

    <!-- Setup Wizard -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="设置向导" title="完成初始设置" v-reveal="0" />
      <div class="space-y-3" v-reveal="1">
        <div v-for="(step, i) in setupSteps" :key="i" class="flex items-start gap-3">
          <div class="w-7 h-7 rounded-full border border-[var(--color-border)] flex items-center justify-center flex-shrink-0 mt-0.5">
            <span class="font-mono text-[11px] text-[var(--color-accent)]">{{ i + 1 }}</span>
          </div>
          <div class="flex-1 pt-0.5">
            <p class="text-[13px] text-[var(--color-text-primary)] mb-0.5">{{ step.title }}</p>
            <p class="text-[13px] text-[var(--color-text-secondary)]" v-if="step.desc">{{ step.desc }}</p>
          </div>
        </div>
      </div>
      <div class="mt-4 rounded-md border border-[var(--color-accent)]/20 bg-[var(--color-accent)]/5 p-3 flex items-start gap-2.5" v-reveal="2">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" stroke-width="2" class="mt-0.5 flex-shrink-0"><path d="M9 12l2 2 4-4"/><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <p class="text-[13px] text-[var(--color-text-secondary)]">
          EmDash 使用 Passkey 认证替代密码。Passkey 更安全，与浏览器的内置密码管理器配合使用。
        </p>
      </div>
    </section>

    <EmDashDivider />

    <!-- First Post -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="发布内容" title="发布第一篇文章" v-reveal="0" />
      <div class="space-y-3" v-reveal="1">
        <div v-for="(step, i) in postSteps" :key="i" class="flex items-start gap-3">
          <div class="w-7 h-7 rounded-full border border-[var(--color-border)] flex items-center justify-center flex-shrink-0 mt-0.5">
            <span class="font-mono text-[11px] text-[var(--color-accent)]">{{ i + 1 }}</span>
          </div>
          <div class="flex-1 pt-0.5">
            <p class="text-[13px] text-[var(--color-text-primary)]">{{ step.title }}</p>
          </div>
        </div>
      </div>
    </section>

    <EmDashDivider />

    <!-- Project Structure -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="项目结构" title="目录结构" v-reveal="0" />
      <div v-reveal="1">
        <TerminalWindow title="项目目录" lang="bash" :code="projectStructure" />
      </div>
    </section>

    <EmDashDivider />

    <!-- Configuration -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="配置文件" title="三个关键文件" v-reveal="0" />
      <div class="space-y-6">
        <div v-reveal="1">
          <h3 class="font-display font-bold text-base mb-2 flex items-center gap-2">
            <span class="text-[var(--color-accent)]">—</span> astro.config.mjs
          </h3>
          <TerminalWindow title="astro.config.mjs" lang="typescript" :code="astroConfigCode" />
        </div>
        <div v-reveal="2">
          <h3 class="font-display font-bold text-base mb-2 flex items-center gap-2">
            <span class="text-[var(--color-accent)]">—</span> src/live.config.ts
          </h3>
          <TerminalWindow title="src/live.config.ts" lang="typescript" :code="liveConfigCode" />
        </div>
        <div v-reveal="3">
          <h3 class="font-display font-bold text-base mb-2 flex items-center gap-2">
            <span class="text-[var(--color-accent)]">—</span> 环境变量
          </h3>
          <TerminalWindow title="Terminal" lang="bash" :code="envCode" />
        </div>
      </div>
    </section>

    <EmDashDivider />

    <!-- Query Content -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="查询内容" title="在页面中查询" v-reveal="0" />
      <div class="space-y-5">
        <div v-reveal="1">
          <h3 class="font-display font-bold text-sm mb-2">查询集合</h3>
          <TerminalWindow title="src/pages/index.astro" lang="astro" :code="queryCollectionCode" />
        </div>
        <div v-reveal="2">
          <h3 class="font-display font-bold text-sm mb-2">按 slug 查询单条记录</h3>
          <TerminalWindow title="src/pages/posts/[slug].astro" lang="astro" :code="queryEntryCode" />
        </div>
      </div>
    </section>

    <EmDashDivider />

    <!-- Type Generation -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="类型生成" title="生成 TypeScript 类型" v-reveal="0" />
      <div v-reveal="1">
        <TerminalWindow title="Terminal" lang="bash" :code="typeGenCode" />
      </div>
      <p class="text-[13px] text-[var(--color-text-secondary)] mt-3" v-reveal="2">
        本地开发时，集成会自动生成并刷新 <code class="text-[var(--color-accent)] font-mono">emdash-env.d.ts</code>；对远程实例运行 <code class="text-[var(--color-accent)] font-mono">emdash types</code> 会写入 <code class="text-[var(--color-accent)] font-mono">.emdash/types.ts</code>。
      </p>
    </section>

    <!-- Next Steps -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="下一步" title="继续探索" v-reveal="0" />
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <SpotlightCard v-for="(step, i) in nextSteps" :key="step.title" v-reveal="i">          <h3 class="font-display font-semibold text-sm mb-1.5">{{ step.title }}</h3>
          <p class="text-[13px] text-[var(--color-text-secondary)] mb-2.5">{{ step.desc }}</p>
          <router-link :to="step.to" class="text-[11px] font-mono text-[var(--color-accent)] link-anim inline-flex items-center gap-1">
            前往
          </router-link>
        </SpotlightCard>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import TerminalWindow from '@/components/TerminalWindow.vue'
import SpotlightCard from '@/components/SpotlightCard.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import EmDashDivider from '@/components/EmDashDivider.vue'

const activePM = ref('npm')
const createCmd = ref('npm create emdash@latest')
const pmCommands: Record<string, string> = {
  npm: 'npm create emdash@latest',
  pnpm: 'pnpm create emdash@latest',
  yarn: 'yarn create emdash',
  bun: 'bun create emdash@latest',
}
watch(activePM, (val) => { createCmd.value = pmCommands[val] })

const prerequisites = [
  { icon: '01', title: 'Node.js v22.23.4+', desc: '需要 v22.23.4 或更高版本' },
  { icon: '02', title: 'npm / pnpm / yarn / bun', desc: '任选一个你偏好的包管理器' },
  { icon: '03', title: '代码编辑器', desc: '推荐使用 VS Code 以获得最佳体验' },
]

const devSteps = [
  { title: '进入项目目录', cmd: 'cd my-emdash-site' },
  { title: '启动开发服务器', cmd: 'npm run dev' },
]

const setupSteps = [
  { title: '导航到 http://localhost:4321/_emdash/admin/' },
  { title: '输入站点标题与标语', desc: '保留“包含示例内容”，以带入模板的欢迎文章与关于页面' },
  { title: '输入管理员邮箱与姓名' },
  { title: '点击 Create Site 注册 Passkey', desc: '使用 Touch ID、Face ID、Windows Hello 或安全密钥' },
]

const postSteps = [
  { title: '在后台侧边栏打开 Posts，再打开 Welcome 文章' },
  { title: '把标题改为 Hello from EmDash，然后点击 Save' },
  { title: '点击 Publish changes，让草稿成为访客可见的版本' },
  { title: '打开 http://localhost:4321/，首页会列出 Hello from EmDash' },
]

const projectStructure = `my-emdash-site/
├── astro.config.mjs          # Astro + EmDash 配置
├── seed/
│   └── seed.json             # 集合、字段与示例内容
├── src/
│   ├── live.config.ts        # Live Collections 配置
│   ├── pages/
│   │   ├── index.astro       # 首页
│   │   ├── [slug].astro      # 页面
│   │   └── posts/
│   │       ├── index.astro   # 文章列表
│   │       └── [slug].astro  # 动态文章页面
│   ├── layouts/
│   │   └── Base.astro        # 基础布局
│   └── components/           # 你的 Astro 组件
├── emdash-env.d.ts           # 自动生成的查询类型
├── .env                      # 脚手架生成的加密密钥
└── package.json`

const astroConfigCode = [
  'imp' + 'ort { defineConfig } from "astro/config";',
  'imp' + 'ort node from "@astrojs/node";',
  'imp' + 'ort react from "@astrojs/react";',
  'imp' + 'ort emdash, { local } from "emdash/astro";',
  'imp' + 'ort { sqlite } from "emdash/db";',
  '',
  'export default defineConfig({',
  '  output: "server",',
  '  adapter: node({ mode: "standalone" }),',
  '  integrations: [',
  '    react(), // 后台面板是 React 应用',
  '    emdash({',
  '      database: sqlite({ url: "file:./data.db" }),',
  '      storage: local({',
  '        directory: "./uploads",',
  '        baseUrl: "/_emdash/api/media/file",',
  '      }),',
  '    }),',
  '  ],',
  '});',
].join('\n')

const liveConfigCode = [
  'imp' + 'ort { defineLiveCollection } from "astro:content";',
  'imp' + 'ort { emdashLoader } from "emdash/runtime";',
  '',
  'export const collections = {',
  '  _emdash: defineLiveCollection({',
  '    loader: emdashLoader(),',
  '  }),',
  '};',
].join('\n')

const envCode = `# 脚手架会把生成的密钥写入 .env（已被 git 忽略）
EMDASH_ENCRYPTION_KEY=emdash_enc_v1_...

# 也可以手动生成新密钥
npx emdash secrets generate`

const queryCollectionCode = [
  '---',
  'imp' + 'ort { getEmDashCollection } from "emdash";',
  'imp' + 'ort Base from "../layouts/Base.astro";',
  '',
  'const { entries: posts, cacheHint } = await getEmDashCollection("posts", {',
  '  orderBy: { published_at: "desc" },',
  '  limit: 10,',
  '});',
  '',
  'if (Astro.cache?.enabled) Astro.cache.set(cacheHint);',
  '---',
  '',
  '<Base title="Home">',
  '  <h1>Latest Posts</h1>',
  '  <ul>',
  '    {posts.map((post) => (',
  '      <li><a href={`/posts/${post.slug}`}>{post.data.title}</a></li>',
  '    ))}',
  '  </ul>',
  '</Base>',
].join('\n')

const queryEntryCode = [
  '---',
  'imp' + 'ort { getEmDashEntry, decodeSlug } from "emdash";',
  '',
  'const slug = decodeSlug(Astro.params.slug);',
  'if (!slug) return Astro.rewrite("/404");',
  '',
  'const { entry: post, error } = await getEmDashEntry("posts", slug);',
  'if (error) throw error;',
  'if (!post) return Astro.rewrite("/404");',
  '---',
  '',
  '<h1>{post.data.title}</h1>',
].join('\n')

const typeGenCode = `# 本地开发时自动生成 emdash-env.d.ts
# 从远程实例生成类型
npx emdash types`

const nextSteps = [
  { title: '核心概念', desc: '理解 EmDash 在底层如何工作', to: '/concepts' },
  { title: '插件系统', desc: '了解沙箱化插件和原生插件', to: '/plugins' },
  { title: '部署指南', desc: '将站点部署到生产环境', to: '/deployment' },
  { title: 'API 参考', desc: '查看 CLI 命令和 REST API', to: '/reference' },
  { title: '介绍', desc: '回顾 EmDash 是什么', to: '/introduction' },
  { title: '首页', desc: '回到起点', to: '/' },
]
</script>
