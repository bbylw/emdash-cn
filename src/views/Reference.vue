<template>
  <div class="pt-14">
    <section class="px-4 sm:px-6 lg:px-8 pt-10 pb-12 max-w-[1400px] mx-auto">
      <div class="flex items-center gap-2 mb-4" v-reveal="0">
        <span class="font-display font-bold text-lg text-[var(--color-accent)] leading-none">—</span>
        <span class="eyebrow">API 参考</span>
      </div>
      <h1 class="font-display font-bold text-[2.25rem] sm:text-4xl tracking-tight leading-[1.05] mb-5" v-reveal="1">
        CLI 命令、配置、<br />
        <span class="text-[var(--color-accent)]">字段类型与 REST API</span>
      </h1>
      <p class="text-base text-[var(--color-text-secondary)] leading-relaxed max-w-xl" v-reveal="2">
        EmDash CLI 提供管理 CMS 实例的命令 — 数据库设置、类型生成、内容 CRUD、Schema 管理和媒体操作。REST API 暴露在 /_emdash/api/ 下。
      </p>
    </section>

    <EmDashDivider />

    <!-- CLI Commands -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="CLI" title="CLI 命令" description="使用 npx emdash 或添加脚本到 package.json 运行。" v-reveal="0" />
      <div class="overflow-x-auto rounded-lg border border-[var(--color-border-soft)] mb-5" v-reveal="1">
        <table class="w-full text-[13px]">
          <thead>
            <tr class="border-b border-[var(--color-border)]">
              <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">命令</th>
              <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">描述</th>
              <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">选项</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--color-border-soft)]">
            <tr v-for="c in cliCommands" :key="c.cmd" class="hover:bg-[var(--color-panel)]">
              <td class="py-2 px-4 font-mono text-[var(--color-accent)] whitespace-nowrap">{{ c.cmd }}</td>
              <td class="py-2 px-4 text-[var(--color-text-secondary)]">{{ c.desc }}</td>
              <td class="py-2 px-4 font-mono text-[11px] text-[var(--color-text-muted)]">{{ c.opts }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div v-reveal="2">
          <h3 class="font-display font-bold text-sm mb-2">类型生成</h3>
          <TerminalWindow title="Terminal" lang="bash" :code="typesCmd" />
        </div>
        <div v-reveal="3">
          <h3 class="font-display font-bold text-sm mb-2">内容管理</h3>
          <TerminalWindow title="Terminal" lang="bash" :code="contentCmd" />
        </div>
      </div>
    </section>

    <EmDashDivider />

    <!-- Configuration -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="配置" title="配置参考" description="通过 astro.config.mjs 中的集成和 src/live.config.ts 中的内容集合进行配置。" v-reveal="0" />
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-5" v-reveal="1">
        <SpotlightCard v-for="(opt, i) in configOptions" :key="opt.name" v-reveal="i">          <div class="flex items-center gap-2 mb-1.5">
            <span class="font-mono text-sm text-[var(--color-accent)]">{{ opt.name }}</span>
            <span v-if="opt.required" class="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-coral)]/10 text-[var(--color-coral)]">必填</span>
            <span v-else class="text-[10px] px-1.5 py-0.5 rounded bg-[var(--color-text-muted)]/10 text-[var(--color-text-muted)]">可选</span>
          </div>
          <p class="text-[13px] text-[var(--color-text-secondary)]">{{ opt.desc }}</p>
        </SpotlightCard>
      </div>
      <div v-reveal="3">
        <h3 class="font-display font-bold text-base mb-3">数据库适配器</h3>
        <TerminalWindow title="astro.config.mjs" lang="typescript" :code="dbAdaptersCode" />
      </div>
    </section>

    <EmDashDivider />

    <!-- Field Types -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="字段类型" title="17 种字段类型" description="每种映射到 SQLite 列类型并提供相应的后台 UI。" v-reveal="0" />
      <div class="space-y-6">
        <div v-reveal="1">
          <h3 class="font-display font-bold text-base mb-2 text-[var(--color-accent)]">文本类型</h3>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <SpotlightCard v-for="ft in textFields" :key="ft.type">
              <div class="font-mono text-sm text-[var(--color-accent)] mb-0.5">{{ ft.type }}</div>
              <div class="text-[12px] text-[var(--color-text-secondary)]">{{ ft.desc }}</div>
              <div class="mt-1.5 font-mono text-[10px] text-[var(--color-text-muted)]">{{ ft.col }}</div>
            </SpotlightCard>
          </div>
        </div>
        <div v-reveal="2">
          <h3 class="font-display font-bold text-base mb-2 text-[var(--color-brand)]">数字与时间</h3>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <SpotlightCard v-for="ft in numberFields" :key="ft.type">
              <div class="font-mono text-sm text-[var(--color-accent)] mb-0.5">{{ ft.type }}</div>
              <div class="text-[12px] text-[var(--color-text-secondary)]">{{ ft.desc }}</div>
              <div class="mt-1.5 font-mono text-[10px] text-[var(--color-text-muted)]">{{ ft.col }}</div>
            </SpotlightCard>
          </div>
        </div>
        <div v-reveal="3">
          <h3 class="font-display font-bold text-base mb-2 text-[var(--color-violet)]">选择与富文本</h3>
          <div class="grid grid-cols-2 lg:grid-cols-4 gap-2">
            <SpotlightCard v-for="ft in selectionFields" :key="ft.type">
              <div class="font-mono text-sm text-[var(--color-accent)] mb-0.5">{{ ft.type }}</div>
              <div class="text-[12px] text-[var(--color-text-secondary)]">{{ ft.desc }}</div>
              <div class="mt-1.5 font-mono text-[10px] text-[var(--color-text-muted)]">{{ ft.col }}</div>
            </SpotlightCard>
          </div>
        </div>
        <div v-reveal="4">
          <h3 class="font-display font-bold text-base mb-2 text-[var(--color-coral)]">媒体与关系</h3>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <SpotlightCard v-for="ft in mediaFields" :key="ft.type">
              <div class="font-mono text-sm text-[var(--color-accent)] mb-0.5">{{ ft.type }}</div>
              <div class="text-[12px] text-[var(--color-text-secondary)]">{{ ft.desc }}</div>
              <div class="mt-1.5 font-mono text-[10px] text-[var(--color-text-muted)]">{{ ft.col }}</div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>

    <EmDashDivider />

    <!-- Hooks -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="钩子" title="钩子参考" description="所有钩子的触发时机、可修改内容和是否独占执行。" v-reveal="0" />
      <div class="overflow-x-auto rounded-lg border border-[var(--color-border-soft)]" v-reveal="1">
        <table class="w-full text-[13px]">
          <thead>
            <tr class="border-b border-[var(--color-border)]">
              <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">钩子</th>
              <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">触发时机</th>
              <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">可修改</th>
              <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">独占</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--color-border-soft)]">
            <tr v-for="h in hooksTable" :key="h.name" class="hover:bg-[var(--color-panel)]">
              <td class="py-1.5 px-4 font-mono text-[11px] text-[var(--color-accent)]">{{ h.name }}</td>
              <td class="py-1.5 px-4 text-[var(--color-text-secondary)]">{{ h.trigger }}</td>
              <td class="py-1.5 px-4 text-[var(--color-text-secondary)]">{{ h.modify }}</td>
              <td class="py-1.5 px-4">
                <span v-if="h.exclusive" class="font-mono text-[11px] text-[var(--color-accent)]">是</span>
                <span v-else class="font-mono text-[11px] text-[var(--color-text-muted)]">否</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <EmDashDivider />

    <!-- REST API -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <SectionHeading eyebrow="REST API" title="REST API 参考" description="在 /_emdash/api/ 下暴露，用于内容管理、媒体上传、Schema、评论和站点设置。" v-reveal="0" />
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-5">
        <SpotlightCard v-reveal="0">
          <h3 class="font-display font-bold text-sm mb-2 text-[var(--color-accent)]">认证</h3>
          <TerminalWindow title="HTTP Header" lang="bash" :code="authCode" />
        </SpotlightCard>
        <SpotlightCard v-reveal="1">
          <h3 class="font-display font-bold text-sm mb-2 text-[var(--color-brand)]">响应格式</h3>
          <TerminalWindow title="Response" lang="json" :code="responseCode" />
        </SpotlightCard>
      </div>
      <div v-reveal="2">
        <h3 class="font-display font-bold text-base mb-3">核心端点</h3>
        <div class="overflow-x-auto rounded-lg border border-[var(--color-border-soft)]">
          <table class="w-full text-[13px]">
            <thead>
              <tr class="border-b border-[var(--color-border)]">
                <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">方法</th>
                <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">路径</th>
                <th class="text-left py-2.5 px-4 font-mono text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider">描述</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--color-border-soft)]">
              <tr v-for="e in apiEndpoints" :key="e.path + e.method" class="hover:bg-[var(--color-panel)]">
                <td class="py-1.5 px-4">
                  <span class="font-mono text-[10px] px-1.5 py-0.5 rounded" :style="{ background: `rgba(${methodColor(e.method)}, 0.1)`, color: `rgb(${methodColor(e.method)})` }">{{ e.method }}</span>
                </td>
                <td class="py-1.5 px-4 font-mono text-[11px] text-[var(--color-accent)]">{{ e.path }}</td>
                <td class="py-1.5 px-4 text-[var(--color-text-secondary)]">{{ e.desc }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="px-4 sm:px-6 lg:px-8 py-14 max-w-[1400px] mx-auto">
      <div class="surface p-8" v-reveal="0">
        <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
          <div>
            <h2 class="font-display font-bold text-xl mb-1.5">准备好创建你的站点了？</h2>
            <p class="text-[var(--color-text-secondary)] text-sm">一键创建 EmDash 站点，5 分钟从安装到发布。</p>
          </div>
          <router-link to="/getting-started" class="inline-flex items-center gap-2 px-4 py-2 rounded-md text-[13px] font-semibold" style="background: var(--color-accent); color: var(--color-base);">
            快速开始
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

const cliCommands = [
  { cmd: 'emdash init', desc: '初始化 EmDash 配置与模板 Schema', opts: '--database, --cwd, --force' },
  { cmd: 'emdash doctor', desc: '检查配置、数据库与定时任务', opts: '--database, --json' },
  { cmd: 'emdash seed', desc: '应用 seed 文件', opts: '--validate, --on-conflict, --no-content' },
  { cmd: 'emdash migrate', desc: '应用或检查数据库迁移', opts: '--check, --status, --json' },
  { cmd: 'emdash types', desc: '生成 TypeScript 类型', opts: '--url, --output' },
  { cmd: 'emdash login', desc: '登录到 EmDash 实例', opts: '--url' },
  { cmd: 'emdash logout', desc: '登出并删除凭据', opts: '--url' },
  { cmd: 'emdash whoami', desc: '显示当前认证用户', opts: '--url, --json' },
  { cmd: 'emdash content', desc: '管理内容（list/get/create/update/publish）', opts: '--status, --limit, --cursor' },
  { cmd: 'emdash schema', desc: '管理集合、字段与区块类型', opts: '--json' },
  { cmd: 'emdash media', desc: '管理媒体与文件夹', opts: '--json' },
  { cmd: 'emdash search', desc: '管理全文搜索索引', opts: '--json' },
  { cmd: 'emdash taxonomy', desc: '管理分类法与术语', opts: '--json' },
  { cmd: 'emdash menu', desc: '管理导航菜单', opts: '--json' },
  { cmd: 'emdash site', desc: '站点级操作', opts: '--json' },
  { cmd: 'emdash import', desc: '导入 WordPress 内容', opts: '' },
  { cmd: 'emdash export-seed', desc: '导出模型为 seed 文件', opts: '' },
  { cmd: 'emdash secrets', desc: '生成加密密钥', opts: 'generate' },
]

const typesCmd = `# 从本地开发服务器生成类型
npx emdash types

# 从远程实例生成
npx emdash types --url https://example.com

# 自定义输出路径
npx emdash types --output src/types/emdash.ts`

const contentCmd = `# 列出已发布的文章
npx emdash content list posts --status published

# 获取单条内容
npx emdash content get posts 01ABC123

# 创建新文章
npx emdash content create posts --data '{"title":"Hello"}'

# 导出 seed 文件
npx emdash export-seed > seed.json`

const configOptions = [
  { name: 'database', required: true, desc: '数据库适配器配置（SQLite、PostgreSQL、libSQL、D1 等）。' },
  { name: 'storage', required: false, desc: '媒体存储适配器；省略时默认本地存储。' },
  { name: 'migrations', required: false, desc: '核心数据库迁移的运行时策略（auto / check / manual）。' },
  { name: 'objectCache', required: false, desc: '缓存内容和配置查询结果到键值存储。' },
  { name: 'plugins', required: false, desc: '在同一进程中运行的原生插件数组。' },
  { name: 'sandboxed', required: false, desc: '在隔离运行时中运行的沙箱化插件数组。' },
  { name: 'sandboxRunner', required: false, desc: '启动隔离插件运行时的工厂（sandbox() 或 workerd runner）。' },
  { name: 'sandbox', required: false, desc: '设为 false 时临时关闭沙箱隔离，用于排查问题。' },
  { name: 'registry', required: false, desc: '插件注册表聚合器与策略配置。' },
  { name: 'marketplace', required: false, desc: '已弃用；旧版 Marketplace 插件的更新地址。' },
  { name: 'mcp', required: false, desc: '启用 /_emdash/api/mcp 端点（默认启用）。' },
  { name: 'coEditing', required: false, desc: '允许多人同时编辑同一篇内容。' },
  { name: 'auth', required: false, desc: '认证适配器，例如 Cloudflare Access。' },
  { name: 'authProviders', required: false, desc: '可插拔的登录提供商数组。' },
  { name: 'siteUrl', required: false, desc: '浏览器面向的公共 origin（反向代理后必设）。' },
  { name: 'allowedOrigins', required: false, desc: '允许的跨站请求来源。' },
  { name: 'admin', required: false, desc: '后台 Logo、名称、语言与隐藏导航项。' },
  { name: 'images', required: false, desc: '图片优化与响应式图片配置。' },
  { name: 'maxUploadSize', required: false, desc: '最大上传大小限制。' },
  { name: 'toolbar', required: false, desc: '行内可视化编辑工具栏配置。' },
]

const dbAdaptersCode = [
  '// SQLite (Node.js)',
  'database: sqlite({ url: "file:./data.db" });',
  '',
  '// PostgreSQL',
  'database: postgres({ connectionString: process.env.DATABASE_URL });',
  '',
  '// libSQL / Turso',
  'database: libsql({',
  '  url: process.env.LIBSQL_DATABASE_URL,',
  '  authToken: process.env.LIBSQL_AUTH_TOKEN,',
  '});',
  '',
  '// Cloudflare D1',
  'database: d1({ binding: "DB" });',
].join('\n')

const textFields = [
  { type: 'string', desc: '短文本（标题、名称）', col: 'TEXT' },
  { type: 'text', desc: '多行纯文本（描述、摘要）', col: 'TEXT' },
  { type: 'url', desc: 'URL 值', col: 'TEXT' },
  { type: 'slug', desc: 'URL 安全标识符', col: 'TEXT' },
]

const numberFields = [
  { type: 'number', desc: '十进制数字（价格、评分）', col: 'REAL' },
  { type: 'integer', desc: '整数（数量、计数）', col: 'INTEGER' },
  { type: 'boolean', desc: 'True/false 开关', col: 'INTEGER' },
  { type: 'datetime', desc: '日期时间（ISO 8601）', col: 'TEXT' },
]

const selectionFields = [
  { type: 'select', desc: '单选下拉', col: 'TEXT' },
  { type: 'multiSelect', desc: '多选', col: 'JSON' },
  { type: 'portableText', desc: '富文本（TipTap）', col: 'JSON' },
  { type: 'json', desc: '任意 JSON 数据', col: 'JSON' },
  { type: 'blocks', desc: '类型化页面区块组合', col: 'JSON' },
]

const mediaFields = [
  { type: 'image', desc: '媒体库图片引用', col: 'TEXT' },
  { type: 'file', desc: '文件引用（PDF 等）', col: 'TEXT' },
  { type: 'reference', desc: '另一集合的条目引用', col: '—' },
  { type: 'repeater', desc: '重复字段组', col: 'JSON' },
]

const hooksTable = [
  { name: 'content:beforeSave', trigger: '内容保存前', modify: '内容数据', exclusive: false },
  { name: 'content:afterSave', trigger: '内容保存后', modify: '无', exclusive: false },
  { name: 'content:beforeDelete', trigger: '内容删除前', modify: '可取消', exclusive: false },
  { name: 'content:afterDelete', trigger: '内容删除后', modify: '无', exclusive: false },
  { name: 'content:beforePublish', trigger: '内容发布前', modify: '可取消', exclusive: false },
  { name: 'content:afterPublish', trigger: '内容发布后', modify: '无', exclusive: false },
  { name: 'content:beforeSchedule', trigger: '内容定时前', modify: '可取消', exclusive: false },
  { name: 'content:afterSchedule', trigger: '内容定时后', modify: '无', exclusive: false },
  { name: 'content:afterRestore', trigger: '内容恢复后', modify: '无', exclusive: false },
  { name: 'media:beforeUpload', trigger: '文件上传前', modify: '文件元数据', exclusive: false },
  { name: 'media:afterUpload', trigger: '文件上传后', modify: '无', exclusive: false },
  { name: 'cron', trigger: '定时任务触发', modify: '无', exclusive: false },
  { name: 'email:beforeSend', trigger: '邮件发送前', modify: '可取消', exclusive: false },
  { name: 'email:deliver', trigger: '投递邮件', modify: '无', exclusive: true },
  { name: 'email:afterSend', trigger: '邮件投递成功后', modify: '无', exclusive: false },
  { name: 'comment:beforeCreate', trigger: '评论存储前', modify: '可取消', exclusive: false },
  { name: 'comment:moderate', trigger: '评论审核', modify: '状态', exclusive: true },
  { name: 'comment:afterCreate', trigger: '评论存储后', modify: '无', exclusive: false },
  { name: 'comment:afterModerate', trigger: '评论状态变更后', modify: '无', exclusive: false },
  { name: 'byline:afterSave', trigger: '署名保存后', modify: '无', exclusive: false },
  { name: 'byline:afterDelete', trigger: '署名删除后', modify: '无', exclusive: false },
  { name: 'page:metadata', trigger: '渲染页面 head', modify: '贡献标签', exclusive: false },
  { name: 'page:fragments', trigger: '渲染页面 body', modify: '注入脚本（仅原生）', exclusive: false },
  { name: 'plugin:install', trigger: '插件首次安装', modify: '无', exclusive: false },
  { name: 'plugin:activate', trigger: '插件启用', modify: '无', exclusive: false },
  { name: 'plugin:deactivate', trigger: '插件禁用', modify: '无', exclusive: false },
  { name: 'plugin:uninstall', trigger: '插件卸载', modify: '无', exclusive: false },
]

const authCode = `Authorization: Bearer $EMDASH_TOKEN

# 使用会话 Cookie 的写操作还需：
X-EmDash-Request: 1`

const responseCode = `{
  "success": true,
  "data": { ... }
}

// 错误响应
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "人类可读的消息",
    "details": { ... }
  }
}`

const apiEndpoints = [
  { method: 'GET', path: '/_emdash/api/content/:collection', desc: '列出内容（分页）' },
  { method: 'POST', path: '/_emdash/api/content/:collection', desc: '创建内容' },
  { method: 'GET', path: '/_emdash/api/content/:collection/:id', desc: '获取单条内容' },
  { method: 'PUT', path: '/_emdash/api/content/:collection/:id', desc: '更新内容' },
  { method: 'DELETE', path: '/_emdash/api/content/:collection/:id', desc: '删除内容（软删除）' },
  { method: 'POST', path: '/_emdash/api/content/:collection/:id/publish', desc: '发布内容' },
  { method: 'POST', path: '/_emdash/api/content/:collection/:id/unpublish', desc: '取消发布' },
  { method: 'POST', path: '/_emdash/api/content/:collection/:id/restore', desc: '从回收站恢复' },
  { method: 'GET', path: '/_emdash/api/media', desc: '列出媒体' },
  { method: 'POST', path: '/_emdash/api/media', desc: '上传媒体' },
  { method: 'GET', path: '/_emdash/api/media/:id', desc: '获取媒体详情' },
  { method: 'PUT', path: '/_emdash/api/media/:id', desc: '更新媒体元数据' },
  { method: 'DELETE', path: '/_emdash/api/media/:id', desc: '删除媒体' },
  { method: 'POST', path: '/_emdash/api/media/upload-url', desc: '获取签名上传地址' },
  { method: 'GET', path: '/_emdash/api/schema/collections', desc: '列出所有集合' },
  { method: 'POST', path: '/_emdash/api/schema/collections', desc: '创建集合' },
  { method: 'GET', path: '/_emdash/api/schema/collections/:slug', desc: '获取集合' },
  { method: 'PUT', path: '/_emdash/api/schema/collections/:slug', desc: '更新集合' },
  { method: 'DELETE', path: '/_emdash/api/schema/collections/:slug', desc: '删除集合' },
  { method: 'GET', path: '/_emdash/api/schema/collections/:slug/fields', desc: '列出字段' },
  { method: 'POST', path: '/_emdash/api/schema/collections/:slug/fields', desc: '创建字段' },
  { method: 'GET', path: '/_emdash/api/taxonomies', desc: '列出分类法' },
  { method: 'GET', path: '/_emdash/api/taxonomies/:name/terms', desc: '列出术语' },
  { method: 'POST', path: '/_emdash/api/taxonomies/:name/terms', desc: '创建术语' },
  { method: 'GET', path: '/_emdash/api/menus', desc: '列出菜单' },
  { method: 'POST', path: '/_emdash/api/menus', desc: '创建菜单' },
  { method: 'GET', path: '/_emdash/api/sections', desc: '列出区块' },
  { method: 'POST', path: '/_emdash/api/sections', desc: '创建区块' },
  { method: 'GET', path: '/_emdash/api/widget-areas', desc: '列出小组件区域' },
  { method: 'POST', path: '/_emdash/api/widget-areas', desc: '创建小组件区域' },
  { method: 'GET', path: '/_emdash/api/settings', desc: '获取站点设置' },
  { method: 'PUT', path: '/_emdash/api/settings', desc: '更新站点设置' },
  { method: 'GET', path: '/_emdash/api/search', desc: '全文搜索' },
  { method: 'POST', path: '/_emdash/api/search/rebuild', desc: '重建搜索索引' },
  { method: 'GET', path: '/_emdash/api/redirects', desc: '列出重定向' },
  { method: 'POST', path: '/_emdash/api/redirects', desc: '创建重定向' },
  { method: 'GET', path: '/_emdash/api/comments/:collection/:contentId', desc: '列出已批准评论' },
  { method: 'POST', path: '/_emdash/api/comments/:collection/:contentId', desc: '提交评论' },
  { method: 'GET', path: '/_emdash/api/admin/comments', desc: '列出待审核评论' },
  { method: 'GET', path: '/_emdash/api/admin/users', desc: '列出用户' },
]

function methodColor(method: string): string {
  switch (method) {
    case 'GET': return '78, 204, 162'
    case 'POST': return '212, 168, 67'
    case 'PUT': return '157, 139, 196'
    case 'PATCH': return '157, 139, 196'
    case 'DELETE': return '232, 130, 107'
    default: return '138, 131, 120'
  }
}
</script>
