<template>
  <div class="pt-14">
    <section class="px-4 sm:px-6 lg:px-8 pt-10 pb-12 max-w-[1400px] mx-auto">
      <div class="flex items-center gap-2 mb-4" v-reveal="0">
        <span class="font-display font-bold text-lg text-[var(--color-accent)] leading-none">—</span>
        <span class="eyebrow">部署指南</span>
      </div>
      <h1 class="font-display font-bold text-[2.25rem] sm:text-4xl tracking-tight leading-[1.05] mb-5" v-reveal="1">
        部署到<br />
        <span class="text-[var(--color-accent)]">Cloudflare</span> 或 <span class="text-[var(--color-brand)]">Node.js</span>
      </h1>
      <p class="text-base text-[var(--color-text-secondary)] leading-relaxed max-w-xl" v-reveal="2">
        EmDash 在任何支持 SQL 数据库和 S3 兼容存储的平台上运行。在 Cloudflare 上表现最佳，但并不被其锁定。
      </p>
    </section>

    <EmDashDivider />

    <!-- Cloudflare -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="Cloudflare" title="部署到 Workers" description="Cloudflare Workers 提供快速、全球分布的运行时，使用 D1 作为数据库、R2 作为媒体存储。" v-reveal="0" />

      <div class="space-y-5">
        <div v-reveal="1">
          <h3 class="font-display font-bold text-sm mb-2 flex items-center gap-2">
            <span class="font-mono text-xs text-[var(--color-accent)]">01</span> 配置 Bindings
          </h3>
          <TerminalWindow title="cloudflare.config.ts" lang="typescript" :code="wranglerCode" />
        </div>
        <div v-reveal="2">
          <h3 class="font-display font-bold text-sm mb-2 flex items-center gap-2">
            <span class="font-mono text-xs text-[var(--color-accent)]">02</span> 配置 EmDash
          </h3>
          <TerminalWindow title="astro.config.mjs" lang="typescript" :code="cfConfigCode" />
        </div>
        <div v-reveal="3">
          <h3 class="font-display font-bold text-sm mb-2 flex items-center gap-2">
            <span class="font-mono text-xs text-[var(--color-accent)]">03</span> 首次启动
          </h3>
          <TerminalWindow title="Terminal" lang="bash" :code="cfDeployCode" />
        </div>
        <div v-reveal="4">
          <h3 class="font-display font-bold text-sm mb-2 flex items-center gap-2">
            <span class="font-mono text-xs text-[var(--color-accent)]">04</span> 定时发布
          </h3>
          <TerminalWindow title="src/worker.ts" lang="typescript" :code="cronCode" />
        </div>
        <div v-reveal="5">
          <h3 class="font-display font-bold text-sm mb-2 flex items-center gap-2">
            <span class="font-mono text-xs text-[var(--color-accent)]">05</span> 高级功能
          </h3>
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-2">
            <SpotlightCard v-for="f in cfAdvanced" :key="f.title">
              <h4 class="font-display font-semibold text-sm mb-1" :style="{ color: f.color }">{{ f.title }}</h4>
              <p class="text-[12px] text-[var(--color-text-secondary)] leading-relaxed">{{ f.desc }}</p>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>

    <EmDashDivider />

    <!-- Node.js -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="Node.js" title="部署到 Node.js" description="EmDash 可运行在任何 Node.js 22.23.4+ 托管平台上。" v-reveal="0" />

      <div class="space-y-5">
        <div v-reveal="1">
          <h3 class="font-display font-bold text-sm mb-2 flex items-center gap-2">
            <span class="font-mono text-xs text-[var(--color-brand)]">01</span> 配置
          </h3>
          <TerminalWindow title="astro.config.mjs" lang="typescript" :code="nodeConfigCode" />
        </div>
        <div v-reveal="2">
          <h3 class="font-display font-bold text-sm mb-2 flex items-center gap-2">
            <span class="font-mono text-xs text-[var(--color-brand)]">02</span> 构建并运行
          </h3>
          <TerminalWindow title="Terminal" lang="bash" :code="nodeBuildCode" />
        </div>
        <div v-reveal="3">
          <h3 class="font-display font-bold text-sm mb-2 flex items-center gap-2">
            <span class="font-mono text-xs text-[var(--color-brand)]">03</span> Docker 部署
          </h3>
          <TerminalWindow title="Dockerfile" lang="bash" :code="dockerCode" />
        </div>
        <div v-reveal="4">
          <h3 class="font-display font-bold text-sm mb-2 flex items-center gap-2">
            <span class="font-mono text-xs text-[var(--color-brand)]">04</span> 插件沙箱（workerd）
          </h3>
          <TerminalWindow title="Terminal" lang="bash" :code="workerdCode" />
        </div>
        <div v-reveal="5">
          <h3 class="font-display font-bold text-sm mb-2 flex items-center gap-2">
            <span class="font-mono text-xs text-[var(--color-brand)]">05</span> 健康检查
          </h3>
          <TerminalWindow title="src/pages/health.ts" lang="typescript" :code="healthCode" />
        </div>
      </div>
    </section>

    <EmDashDivider />

    <!-- Env Vars -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="环境变量" title="配置环境变量" v-reveal="0" />
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-5">
        <SpotlightCard v-reveal="0">
          <h3 class="font-display font-bold text-sm mb-3 text-[var(--color-accent)]">加密密钥</h3>
          <TerminalWindow title="Terminal" lang="bash" :code="encKeyCode" />
          <p class="text-[12px] text-[var(--color-text-secondary)] mt-2.5 leading-relaxed">
            密钥由你提供，从不存储在数据库中。请妥善备份。
          </p>
        </SpotlightCard>
        <SpotlightCard v-reveal="1">
          <h3 class="font-display font-bold text-sm mb-3 text-[var(--color-brand)]">可选覆盖</h3>
          <div class="overflow-x-auto rounded border border-[var(--color-border-soft)]">
            <table class="w-full text-[12px]">
              <thead>
                <tr class="border-b border-[var(--color-border)]">
                  <th class="text-left py-2 px-3 font-mono text-[10px] text-[var(--color-text-muted)]">变量</th>
                  <th class="text-left py-2 px-3 font-mono text-[10px] text-[var(--color-text-muted)]">描述</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--color-border-soft)]">
                <tr v-for="v in optionalVars" :key="v.name">
                  <td class="py-1.5 px-3 font-mono text-[var(--color-accent)]">{{ v.name }}</td>
                  <td class="py-1.5 px-3 text-[var(--color-text-secondary)]">{{ v.desc }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </SpotlightCard>
      </div>
      <div v-reveal="2">
        <h3 class="font-display font-bold text-base mb-3">数据库与存储变量</h3>
        <div class="overflow-x-auto rounded-lg border border-[var(--color-border-soft)]">
          <table class="w-full text-[13px]">
            <thead>
              <tr class="border-b border-[var(--color-border)]">
                <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">变量</th>
                <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">描述</th>
                <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">示例</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--color-border-soft)]">
              <tr v-for="v in dbVars" :key="v.name" class="hover:bg-[var(--color-panel)]">
                <td class="py-2 px-4 font-mono text-[var(--color-accent)]">{{ v.name }}</td>
                <td class="py-2 px-4 text-[var(--color-text-secondary)]">{{ v.desc }}</td>
                <td class="py-2 px-4 font-mono text-[11px] text-[var(--color-text-muted)]">{{ v.example }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <EmDashDivider />

    <!-- Database Options -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="数据库" title="数据库选项" description="SQL 查询通过 Kysely 构建，可与多种数据库协同工作。" v-reveal="0" />
      <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
        <SpotlightCard v-for="(db, i) in databases" :key="db.name" v-reveal="i">
          <div class="flex items-center gap-2 mb-2.5">
            <div class="w-1.5 h-1.5 rounded-full" :style="{ background: db.color }"></div>
            <span class="font-display font-bold text-sm">{{ db.name }}</span>
          </div>
          <p class="text-[13px] text-[var(--color-text-secondary)] mb-2">{{ db.desc }}</p>
          <div class="text-[11px] font-mono text-[var(--color-text-muted)]">{{ db.adapter }}</div>
        </SpotlightCard>
      </div>
    </section>

    <!-- CTA -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <div class="surface p-8" v-reveal="0">
        <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div>
            <h2 class="font-display font-bold text-xl mb-1.5">查看 API 参考文档</h2>
            <p class="text-[var(--color-text-secondary)] text-sm">了解 CLI 命令、配置选项、字段类型、钩子和 REST API。</p>
          </div>
          <router-link to="/reference" class="inline-flex items-center gap-2 px-4 py-2 rounded-md text-[13px] font-semibold" style="background: var(--color-accent); color: var(--color-base);">
            API 参考
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import TerminalWindow from '@/components/TerminalWindow.vue'
import SpotlightCard from '@/components/SpotlightCard.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import EmDashDivider from '@/components/EmDashDivider.vue'

const wranglerCode = `import { bindings, defineConfig, exports, triggers } from "cf/config";

export default defineConfig({
  worker: {
    name: "my-emdash-site",
    compatibilityDate: "2026-02-24",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./src/worker.ts",
    triggers: [
      triggers.scheduled({ schedule: "* * * * *" }),
    ],
    env: {
      DB: bindings.d1({ name: "my-emdash-site" }),
      MEDIA: bindings.r2({ name: "my-emdash-media" }),
      EMDASH_ROOMS: bindings.durableObject({
        worker: "my-emdash-site",
        exportName: "EmDashRoom",
      }),
      // LOADER: bindings.workerLoader(), // 沙箱插件，需 Workers Paid
    },
    exports: {
      EmDashRoom: exports.durableObject({ storage: "sqlite" }),
    },
  },
});`

const cfConfigCode = [
  'imp' + 'ort { defineConfig } from "astro/config";',
  'imp' + 'ort cloudflare from "@astrojs/cloudflare";',
  'imp' + 'ort react from "@astrojs/react";',
  'imp' + 'ort emdash from "emdash/astro";',
  'imp' + 'ort { d1, r2, sandbox } from "@emdash-cms/cloudflare";',
  '',
  'export default defineConfig({',
  '  output: "server",',
  '  adapter: cloudflare(),',
  '  integrations: [',
  '    react(), // 后台面板是 React 应用',
  '    emdash({',
  '      database: d1({ binding: "DB" }),',
  '      storage: r2({ binding: "MEDIA" }),',
  '      sandboxRunner: sandbox(),',
  '    }),',
  '  ],',
  '});',
].join('\n')

const cfDeployCode = `# 部署到 Cloudflare Workers（@astrojs/cloudflare 15）
pnpm exec cf auth login
pnpm build
pnpm exec cf deploy --prebuilt

# 站点现在上线于
# https://my-emdash-site.<your-subdomain>.workers.dev
# 14 及更早版本继续使用 wrangler.jsonc 与 wrangler deploy`

const cronCode = `// src/worker.ts
export {
  EmDashWorker as default,
  EmDashRoom,
  EmDashRoomSite,
  PluginBridge,
} from "@emdash-cms/cloudflare/worker";`

const cfAdvanced = [
  { title: '对象缓存', desc: '在 KV 中缓存内容和配置查询结果。', color: 'var(--color-brand)' },
  { title: '公开 R2', desc: '直接从 R2 提供媒体，提升性能。', color: 'var(--color-accent)' },
  { title: '图片转换', desc: '通过 Cloudflare Images 在 Worker 内缩放与转码。', color: 'var(--color-violet)' },
  { title: 'Workers Cache', desc: '在边缘缓存整页响应，降低数据库读取。', color: 'var(--color-sky)' },
]

const nodeConfigCode = [
  'imp' + 'ort { defineConfig } from "astro/config";',
  'imp' + 'ort node from "@astrojs/node";',
  'imp' + 'ort emdash, { local } from "emdash/astro";',
  'imp' + 'ort { sqlite } from "emdash/db";',
  '',
  'export default defineConfig({',
  '  output: "server",',
  '  adapter: node({ mode: "standalone" }),',
  '  integrations: [',
  '    emdash({',
  '      database: sqlite({ url: "file:./data/emdash.db" }),',
  '      storage: local({',
  '        directory: "./data/uploads",',
  '        baseUrl: "/_emdash/api/media/file",',
  '      }),',
  '    }),',
  '  ],',
  '});',
].join('\n')

const nodeBuildCode = `# 构建项目
npm run build

# 启动服务器（生产安装向导需要公开地址）
EMDASH_SITE_URL=https://example.com node ./dist/server/entry.mjs

# 服务器运行在 http://localhost:4321`

const dockerCode = `FROM node:22-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-slim
WORKDIR /app
RUN apt-get update \\
  && apt-get install -y --no-install-recommends ca-certificates \\
  && rm -rf /var/lib/apt/lists/*
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./
COPY --from=builder /app/.emdash ./.emdash
RUN mkdir -p data
ENV HOST=0.0.0.0
ENV PORT=4321
EXPOSE 4321
CMD ["node", "./dist/server/entry.mjs"]

# 运行：docker run --init -e EMDASH_SITE_URL=https://example.com -p 4321:4321 ...`

const healthCode = [
  '// EmDash 已内置健康检查：GET /_emdash/api/health',
  '// 返回 200 以及产品名和 EmDash 版本号',
  'export const GET = () => {',
  '  return new Response("OK", { status: 200 });',
  '};',
].join('\n')

const workerdCode = `# 安装 workerd 沙箱运行器（用于 sandboxed 插件）
npm install @emdash-cms/sandbox-workerd workerd

# astro.config.mjs
# sandboxRunner: "@emdash-cms/sandbox-workerd/sandbox"`

const encKeyCode = `# 生成加密密钥
npx emdash secrets generate

# 添加到环境变量
EMDASH_ENCRYPTION_KEY=emdash_enc_v1_...

# Cloudflare（@astrojs/cloudflare 15）
pnpm exec cf workers secrets update EMDASH_ENCRYPTION_KEY`

const optionalVars = [
  { name: 'EMDASH_PREVIEW_SECRET', desc: '覆盖预览 HMAC 密钥' },
  { name: 'EMDASH_IP_SALT', desc: '覆盖 IP 哈希盐' },
  { name: 'EMDASH_AUTH_SECRET', desc: '可选，用作 IP 盐源' },
]

const dbVars = [
  { name: 'EMDASH_SITE_URL', desc: '公开站点 origin', example: 'https://example.com' },
  { name: 'DATABASE_PATH', desc: 'SQLite 数据库路径', example: '/data/emdash.db' },
  { name: 'HOST', desc: '服务器主机', example: '0.0.0.0' },
  { name: 'PORT', desc: '服务器端口', example: '4321' },
  { name: 'S3_ENDPOINT', desc: 'S3 端点 URL', example: 'https://xxx.r2.cloudflarestorage.com' },
  { name: 'S3_BUCKET', desc: 'S3 存储桶名称', example: 'my-media-bucket' },
  { name: 'S3_ACCESS_KEY_ID', desc: 'S3 访问密钥', example: 'AKIA...' },
  { name: 'S3_SECRET_ACCESS_KEY', desc: 'S3 秘密密钥', example: '...' },
  { name: 'S3_REGION', desc: 'S3 区域', example: 'auto' },
  { name: 'S3_PUBLIC_URL', desc: '媒体公开 URL', example: 'https://cdn.example.com' },
]

const databases = [
  { name: 'SQLite', desc: '本地开发首选', adapter: 'sqlite({ url })', color: '#4ecca2' },
  { name: 'Cloudflare D1', desc: '边缘 SQLite', adapter: 'd1({ binding })', color: '#d4a843' },
  { name: 'libSQL / Turso', desc: '远程 SQLite，全球低延迟', adapter: 'libsql({ url, authToken })', color: '#9d8bc4' },
  { name: 'PostgreSQL', desc: '生产级关系数据库', adapter: 'postgres({ connectionString })', color: '#e8826b' },
  { name: 'Cloudflare Hyperdrive', desc: '从 Worker 加速 PostgreSQL', adapter: 'hyperdrive({ binding })', color: '#5ba3d4' },
  { name: 'Durable Objects', desc: 'D1 之上的会话一致性', adapter: 'durableObjects({ binding })', color: '#78cca2' },
]
</script>
