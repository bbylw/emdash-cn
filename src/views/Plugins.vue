<template>
  <div class="pt-14">
    <section class="px-4 sm:px-6 lg:px-8 pt-10 pb-12 max-w-[1400px] mx-auto">
      <div class="flex items-center gap-2 mb-4" v-reveal="0">
        <span class="font-display font-bold text-lg text-[var(--color-accent)] leading-none">—</span>
        <span class="eyebrow">插件系统</span>
      </div>
      <h1 class="font-display font-bold text-[2.25rem] sm:text-4xl tracking-tight leading-[1.05] mb-5" v-reveal="1">
        通过定义的扩展面<br />
        <span class="text-[var(--color-accent)]">扩展 EmDash</span>
      </h1>
      <p class="text-base text-[var(--color-text-secondary)] leading-relaxed max-w-xl" v-reveal="2">
        插件可以响应内容生命周期事件、存储自己的数据、向管理员暴露设置项、在后台面板中添加页面、以及提供 API 路由。沙箱化插件通过可配置的 sandbox runner 隔离执行：Cloudflare 上使用 Dynamic Worker，Node.js 上使用 workerd 子进程。
      </p>
    </section>

    <EmDashDivider />

    <!-- Capabilities -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="能力" title="插件能做什么" v-reveal="0" />
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <SpotlightCard v-for="(c, i) in capabilities" :key="c.title" v-reveal="i">
          <div class="flex items-center gap-2 mb-2.5">
            <span class="font-mono text-[11px] font-bold" :style="{ color: `rgb(${c.color})` }">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="text-[var(--color-border)]">—</span>
          </div>
          <h3 class="font-display font-semibold text-sm mb-1.5">{{ c.title }}</h3>
          <p class="text-[13px] text-[var(--color-text-secondary)] leading-relaxed">{{ c.desc }}</p>
        </SpotlightCard>
      </div>
    </section>

    <EmDashDivider />

    <!-- Two kinds -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="插件类型" title="两种插件格式" v-reveal="0" />
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <SpotlightCard v-reveal="0">
          <div class="flex items-center gap-2 mb-3">
            <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-brand)]/10 text-[var(--color-brand)]">SANDBOXED</span>
          </div>
          <h3 class="font-display font-bold text-base mb-2">沙箱化插件</h3>
          <p class="text-[13px] text-[var(--color-text-secondary)] leading-relaxed mb-4">
            在可配置的沙箱运行器管理的隔离运行时中运行。可以从插件注册表一键安装，受能力和资源强制约束，只能访问声明的 API。
          </p>
          <ul class="space-y-1.5">
            <li v-for="f in sandboxFeatures" :key="f" class="flex items-center gap-2 text-[13px] text-[var(--color-text-secondary)]">
              <span class="text-[var(--color-brand)]">—</span>{{ f }}
            </li>
          </ul>
        </SpotlightCard>
        <SpotlightCard v-reveal="1">
          <div class="flex items-center gap-2 mb-3">
            <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-violet)]/10 text-[var(--color-violet)]">NATIVE</span>
          </div>
          <h3 class="font-display font-bold text-base mb-2">原生插件</h3>
          <p class="text-[13px] text-[var(--color-text-secondary)] leading-relaxed mb-4">
            在与 Astro 站点相同的进程中运行。拥有对运行时的完全访问权限，可以提供 React 后台页面、Portable Text 渲染组件和页面片段 (HTML)。
          </p>
          <ul class="space-y-1.5">
            <li v-for="f in nativeFeatures" :key="f" class="flex items-center gap-2 text-[13px] text-[var(--color-text-secondary)]">
              <span class="text-[var(--color-violet)]">—</span>{{ f }}
            </li>
          </ul>
        </SpotlightCard>
      </div>
    </section>

    <EmDashDivider />

    <!-- First plugin -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="第一个插件" title="创建沙箱化插件" description="一个最小化的沙箱化插件：记录每次内容保存，暴露一个 API 路由。" v-reveal="0" />

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-4" v-reveal="1">
          <h3 class="font-display font-bold text-sm mb-2">文件结构</h3>
          <TerminalWindow title="结构" lang="bash" :code="pluginStructure" />
        </div>
        <div class="lg:col-span-8 space-y-3" v-reveal="2">
          <div>
            <h3 class="font-display font-bold text-sm mb-2 flex items-center gap-2">
              <span class="text-[var(--color-accent)] font-mono text-xs">①</span> emdash-plugin.jsonc
            </h3>
            <TerminalWindow title="emdash-plugin.jsonc" lang="json" :code="manifestCode" />
          </div>
          <div>
            <h3 class="font-display font-bold text-sm mb-2 flex items-center gap-2">
              <span class="text-[var(--color-accent)] font-mono text-xs">②</span> src/plugin.ts
            </h3>
            <TerminalWindow title="src/plugin.ts" lang="typescript" :code="pluginTsCode" />
          </div>
        </div>
      </div>

      <div class="mt-5" v-reveal="3">
        <h3 class="font-display font-bold text-sm mb-2 flex items-center gap-2">
          <span class="text-[var(--color-accent)] font-mono text-xs">③</span> 注册插件
        </h3>
        <TerminalWindow title="astro.config.mjs" lang="typescript" :code="registerCode" />
      </div>

      <div class="mt-5" v-reveal="4">
        <h3 class="font-display font-bold text-sm mb-2">构建并运行</h3>
        <TerminalWindow title="Terminal" lang="bash" :code="buildCode" />
      </div>
    </section>

    <EmDashDivider />

    <!-- Hooks -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="钩子系统" title="拦截和修改行为" description="钩子允许插件在内容、媒体、邮件、评论和页面生命周期的特定点拦截和修改 EmDash 行为。" v-reveal="0" />

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
        <SpotlightCard v-for="(group, i) in hookGroups" :key="group.name" v-reveal="i">
          <div class="font-mono text-xs text-[var(--color-accent)] mb-2">{{ group.name }}</div>
          <div class="space-y-1.5">
            <div v-for="h in group.hooks" :key="h.name" class="text-[12px]">
              <span class="font-mono text-[var(--color-text-primary)]">{{ h.name }}</span>
              <span class="text-[var(--color-text-muted)] ml-1.5">{{ h.desc }}</span>
            </div>
          </div>
        </SpotlightCard>
      </div>

      <div v-reveal="3">
        <h3 class="font-display font-bold text-base mb-3">示例：content:beforeSave</h3>
        <TerminalWindow title="plugin.ts" lang="typescript" :code="hookExample" />
      </div>
    </section>

    <EmDashDivider />

    <!-- Plugin Context -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="插件上下文" title="PluginContext" description="每个钩子和路由处理器都接收一个 PluginContext，提供对存储、日志、HTTP、邮件等的访问。" v-reveal="0" />
      <div class="overflow-x-auto rounded-lg border border-[var(--color-border-soft)]" v-reveal="1">
        <table class="w-full text-[13px]">
          <thead>
            <tr class="border-b border-[var(--color-border)]">
              <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">属性</th>
              <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">描述</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--color-border-soft)]">
            <tr v-for="c in ctxProps" :key="c.prop" class="hover:bg-[var(--color-panel)]">
              <td class="py-2 px-4 font-mono text-[var(--color-accent)]">{{ c.prop }}</td>
              <td class="py-2 px-4 text-[var(--color-text-secondary)]">{{ c.desc }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- CTA -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <div class="surface p-8" v-reveal="0">
        <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div>
            <h2 class="font-display font-bold text-xl mb-1.5">准备好部署了？</h2>
            <p class="text-[var(--color-text-secondary)] text-sm">了解如何在 Cloudflare 或 Node.js 上部署你的 EmDash 站点。</p>
          </div>
          <router-link to="/deployment" class="inline-flex items-center gap-2 px-4 py-2 rounded-md text-[13px] font-semibold" style="background: var(--color-accent); color: var(--color-base);">
            部署指南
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

const capabilities = [
  { title: '响应事件', desc: '在内容保存、媒体上传、评论审核、定时任务和插件生命周期事件时运行代码。', color: '78, 204, 162' },
  { title: '存储数据', desc: '在索引集合中持久化插件特定记录，以及用于设置和状态的每插件键值存储。', color: '212, 168, 67' },
  { title: '添加后台页面', desc: '向后台面板提供页面和仪表盘小组件，具有自动生成的设置表单。', color: '157, 139, 196' },
  { title: '提供 API 路由', desc: '在 /_emdash/api/plugins/<id>/<route> 下暴露端点，用于后台 UI 或外部集成。', color: '232, 130, 107' },
  { title: '调用外部 API', desc: '使用声明的主机白名单发起 HTTP 请求。', color: '91, 163, 212' },
  { title: '发送邮件', desc: '通过配置的提供商发送事务邮件。', color: '78, 204, 162' },
]

const sandboxFeatures = [
  '从插件注册表一键安装',
  '受能力和资源强制约束',
  '只能访问声明的 API',
  'Cloudflare 上运行于 Dynamic Worker',
  'Node.js 上运行于 workerd 子进程',
  '推荐用于第三方插件',
]

const nativeFeatures = [
  '在主机进程中运行',
  '拥有对运行时的完全访问权限',
  '可以提供 React 后台页面',
  '可以提供 Portable Text 组件',
  '可以注入页面片段 (HTML)',
  '通过代码变更加部署安装',
]

const pluginStructure = `my-plugin/
├── emdash-plugin.jsonc  # 身份 + 信任契约
├── src/
│   └── plugin.ts       # 钩子、路由
├── package.json
└── tsconfig.json`

const manifestCode = `{
  "$schema": "./node_modules/@emdash-cms/plugin-cli/schemas/emdash-plugin.schema.json",
  "slug": "plugin-hello",
  "publisher": "did:plc:abc123def456",
  "license": "MIT",
  "capabilities": [],
  "allowedHosts": [],
  "storage": {
    "events": { "indexes": ["timestamp"] }
  }
}`

const pluginTsCode = [
  'imp' + 'ort type { SandboxedPlugin } from "emdash/plugin";',
  '',
  'export default {',
  '  hooks: {',
  '    "content:afterSave": {',
  '      handler: async (event, ctx) => {',
  '        ctx.log.info("Content saved", {',
  '          collection: event.collection,',
  '          id: event.content.id,',
  '        });',
  '        await ctx.storage.events.put(`save-${Date.now()}`, {',
  '          timestamp: new Date().toISOString(),',
  '          collection: event.collection,',
  '          contentId: event.content.id,',
  '        });',
  '      },',
  '    },',
  '  },',
  '  routes: {',
  '    recent: {',
  '      handler: async (_routeCtx, ctx) => {',
  '        const result = await ctx.storage.events.query({ limit: 10 });',
  '        return { events: result.items };',
  '      },',
  '    },',
  '  },',
  '} satisfies SandboxedPlugin;',
].join('\n')

const registerCode = [
  'imp' + 'ort { defineConfig } from "astro/config";',
  'imp' + 'ort emdash from "emdash/astro";',
  'imp' + 'ort { sandbox } from "@emdash-cms/cloudflare";',
  'imp' + 'ort hello from "@my-org/plugin-hello";',
  '',
  'export default defineConfig({',
  '  integrations: [',
  '    emdash({',
  '      sandboxed: [hello],',
  '      sandboxRunner: sandbox(),',
  '    }),',
  '  ],',
  '});',
].join('\n')

const buildCode = `# 验证清单
emdash-plugin validate

# 构建并输出到 dist/
emdash-plugin build

# 开发模式（保存时重建）
emdash-plugin dev

# 在站点中安装并启动 dev server
pnpm add file:../plugin-hello
npm run dev`

const hookGroups = [
  {
    name: 'Content Hooks',
    hooks: [
      { name: 'content:beforeSave', desc: '保存前修改内容' },
      { name: 'content:afterSave', desc: '保存后副作用' },
      { name: 'content:beforeDelete', desc: '删除前可取消' },
      { name: 'content:afterDelete', desc: '删除后清理' },
      { name: 'content:beforePublish', desc: '发布前可取消' },
      { name: 'content:afterPublish', desc: '发布后' },
      { name: 'content:beforeSchedule', desc: '定时前可取消' },
      { name: 'content:afterSchedule', desc: '定时发布后' },
      { name: 'content:afterRestore', desc: '恢复后' },
    ],
  },
  {
    name: 'Media & Lifecycle',
    hooks: [
      { name: 'media:beforeUpload', desc: '上传前修改元数据' },
      { name: 'media:afterUpload', desc: '上传后处理' },
      { name: 'plugin:install', desc: '首次安装时' },
      { name: 'plugin:activate', desc: '启用时' },
      { name: 'plugin:deactivate', desc: '禁用时' },
      { name: 'plugin:uninstall', desc: '卸载时' },
    ],
  },
  {
    name: 'Other Hooks',
    hooks: [
      { name: 'cron', desc: '定时任务触发' },
      { name: 'email:beforeSend', desc: '邮件发送前可取消' },
      { name: 'email:deliver', desc: '投递邮件（独占）' },
      { name: 'comment:beforeCreate', desc: '评论存储前可取消' },
      { name: 'comment:moderate', desc: '评论审核（独占）' },
      { name: 'byline:afterSave', desc: '署名保存后' },
      { name: 'page:metadata', desc: '渲染页面 head 时贡献标签' },
      { name: 'page:fragments', desc: '渲染页面 body 时注入脚本（仅原生）' },
    ],
  },
]

const hookExample = [
  'imp' + 'ort { definePlugin } from "emdash";',
  '',
  'export default definePlugin({',
  '  id: "my-plugin",',
  '  version: "1.0.0",',
  '  hooks: {',
  '    "content:beforeSave": async (event, ctx) => {',
  '      const { content, collection, isNew } = event;',
  '      if (isNew) {',
  '        content.createdBy = "system";',
  '      }',
  '      content.modifiedAt = new Date().toISOString();',
  '      return content;',
  '    },',
  '    "content:afterSave": async (event, ctx) => {',
  '      if (event.collection === "posts" && event.content.status === "published") {',
  '        await ctx.http?.fetch("https://api.example.com/notify", {',
  '          method: "POST",',
  '          body: JSON.stringify({ postId: event.content.id }),',
  '        });',
  '      }',
  '    },',
  '    "content:beforeDelete": async (event, ctx) => {',
  '      const item = await ctx.content?.get(event.collection, event.id);',
  '      if (item?.data.protected) return false;',
  '      return true;',
  '    },',
  '  },',
  '});',
].join('\n')

const ctxProps = [
  { prop: 'ctx.storage', desc: '插件声明的集合存储' },
  { prop: 'ctx.kv', desc: '每插件键值存储：get, set, delete, list' },
  { prop: 'ctx.log', desc: '结构化日志器：info, warn, error' },
  { prop: 'ctx.http', desc: 'HTTP 客户端（需要 network 能力）' },
  { prop: 'ctx.email', desc: '邮件发送（需要 email:send 能力）' },
  { prop: 'ctx.content', desc: '内容读取访问（需要 content:read 能力）' },
]
</script>
