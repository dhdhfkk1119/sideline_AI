import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { loadEnv, type Plugin } from 'vite'
import { products } from '../src/data/products'
import { categories, GROUP_LABELS } from '../src/data/categories'
import { parseGuide } from '../src/utils/frontmatter'

const SITE_NAME = '오늘의 테크픽'
const TAGLINE = '구매 전에 알아야 할 정보를 한눈에'
const DEFAULT_DESC = '키보드, 마우스부터 식품까지, 구매 전에 알아야 할 정보를 정리하는 정보 사이트.'
const DEFAULT_OG = '/og-default.png'

interface PageMeta {
  path: string
  title?: string
  description: string
  image?: string
  type?: 'website' | 'article'
  noindex?: boolean
  lastmod?: string
  inSitemap?: boolean
  jsonLd?: object[]
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** 빌드 시 페이지별 정적 HTML(OG 메타·JSON-LD 포함), sitemap.xml, robots.txt 를 dist 에 생성한다. */
export function seoPlugin(): Plugin {
  let root = ''
  let outDir = 'dist'
  let base = ''
  let verifyTags = ''
  return {
    name: 'seo-static-pages',
    apply: 'build',
    configResolved(config) {
      root = config.root
      outDir = join(config.root, config.build.outDir)
      const env = loadEnv(config.mode, config.root, 'VITE_')
      const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
      base = (env.VITE_SITE_URL || (vercel ? `https://${vercel}` : '')).replace(/\/$/, '')
      // 검색엔진 소유권 확인용 메타 태그 (Vercel 환경변수로 설정)
      verifyTags = [
        env.VITE_GOOGLE_SITE_VERIFICATION ? `<meta name="google-site-verification" content="${esc(env.VITE_GOOGLE_SITE_VERIFICATION)}" />` : '',
        env.VITE_NAVER_SITE_VERIFICATION ? `<meta name="naver-site-verification" content="${esc(env.VITE_NAVER_SITE_VERIFICATION)}" />` : '',
      ].filter(Boolean).join('\n    ')
      if (!base) {
        base = 'http://localhost:4173'
        console.warn('\n[seo] VITE_SITE_URL 이 없어 임시 주소를 사용합니다. 배포 전에 실제 도메인을 환경변수로 설정하세요.\n')
      }
    },
    closeBundle() {
      const tplPath = join(outDir, 'index.html')
      if (!existsSync(tplPath)) return
      const tpl = readFileSync(tplPath, 'utf8')

      const guidesDir = join(root, 'src/content/guides')
      const guides = readdirSync(guidesDir)
        .filter((f) => f.endsWith('.md'))
        .map((f) => parseGuide(f.replace(/\.md$/, ''), readFileSync(join(guidesDir, f), 'utf8')))
        .filter((g) => g.isPublished)
      const liveProducts = products.filter((p) => p.isPublished)

      const abs = (p: string) => (p.startsWith('http') ? p : base + p)
      const crumbs = (items: { name: string; path: string }[]) => ({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })),
      })
      const home = { name: '홈', path: '/' }

      const pages: PageMeta[] = [
        {
          path: '/', description: DEFAULT_DESC, lastmod: undefined,
          jsonLd: [
            { '@context': 'https://schema.org', '@type': 'Organization', name: SITE_NAME, url: base, logo: abs('/favicon.svg') },
            { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: base },
          ],
        },
        { path: '/guide', title: '구매 가이드', description: '구매 전에 알아두면 좋은 기본 지식을 정리했습니다.', jsonLd: [crumbs([home, { name: '구매 가이드', path: '/guide' }])] },
        { path: '/about', title: '사이트 소개', description: '오늘의 테크픽은 구매 전 확인해야 할 정보를 정리해 합리적인 선택을 돕는 정보 제공 사이트입니다.' },
        { path: '/privacy', title: '개인정보처리방침', description: '오늘의 테크픽의 개인정보 처리 방침' },
        { path: '/terms', title: '이용약관', description: '오늘의 테크픽 이용약관' },
        { path: '/contact', title: '문의하기', description: '오늘의 테크픽 문의, 제휴, 콘텐츠 오류 제보' },
        { path: '/disclosure', title: '제휴 마케팅 고지', description: '오늘의 테크픽의 쿠팡 파트너스 제휴 활동 안내' },
        { path: '/search', title: '검색', description: DEFAULT_DESC, noindex: true, inSitemap: false },
        { path: '/compare', title: '상품 비교', description: '최대 3개 상품을 나란히 비교합니다.', noindex: true, inSitemap: false },
      ]

      for (const c of categories) {
        pages.push({
          path: `/category/${c.slug}`, title: c.name, description: c.description,
          jsonLd: [crumbs([home, { name: GROUP_LABELS[c.group], path: '/' }, { name: c.name, path: `/category/${c.slug}` }])],
        })
      }
      for (const g of guides) {
        const path = `/guide/${g.slug}`
        pages.push({
          path, title: g.title, description: g.summary, image: g.ogImage, type: 'article', lastmod: g.updatedAt,
          jsonLd: [
            crumbs([home, { name: '구매 가이드', path: '/guide' }, { name: g.title, path }]),
            {
              '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.summary,
              datePublished: g.publishedAt, dateModified: g.updatedAt, mainEntityOfPage: abs(path),
              image: abs(g.ogImage ?? DEFAULT_OG),
              author: { '@type': 'Organization', name: SITE_NAME }, publisher: { '@type': 'Organization', name: SITE_NAME },
            },
          ],
        })
      }
      for (const p of liveProducts) {
        const path = `/product/${p.slug}`
        const cat = categories.find((c) => c.slug === p.category)
        pages.push({
          path, title: p.name, description: p.description, image: p.image, lastmod: p.updatedAt,
          // 샘플 상품은 검색엔진에 노출하지 않는다.
          noindex: !!p.isSample, inSitemap: !p.isSample,
          jsonLd: p.isSample ? [] : [
            crumbs([home, ...(cat ? [{ name: cat.name, path: `/category/${cat.slug}` }] : []), { name: p.name, path }]),
            // 가격, 평점, 리뷰는 확보된 데이터가 없으므로 넣지 않는다.
            { '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.description, brand: { '@type': 'Brand', name: p.brand }, ...(p.image ? { image: abs(p.image) } : {}) },
          ],
        })
      }

      const render = (m: PageMeta) => {
        const title = m.title ? `${m.title} | ${SITE_NAME}` : `${SITE_NAME} - ${TAGLINE}`
        const url = abs(m.path)
        const tags = [
          verifyTags,
          `<link rel="canonical" href="${esc(url)}" />`,
          m.noindex ? '<meta name="robots" content="noindex, follow" />' : '',
          `<meta property="og:type" content="${m.type ?? 'website'}" />`,
          `<meta property="og:site_name" content="${SITE_NAME}" />`,
          `<meta property="og:locale" content="ko_KR" />`,
          `<meta property="og:title" content="${esc(title)}" />`,
          `<meta property="og:description" content="${esc(m.description)}" />`,
          `<meta property="og:url" content="${esc(url)}" />`,
          `<meta property="og:image" content="${esc(abs(m.image ?? DEFAULT_OG))}" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
          ...(m.jsonLd ?? []).map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
        ].filter(Boolean).join('\n    ')
        return tpl
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
          .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(m.description)}" />`)
          .replace('</head>', `    ${tags}\n  </head>`)
      }

      for (const m of pages) {
        const html = render(m)
        if (m.path === '/') { writeFileSync(tplPath, html); continue }
        const dir = join(outDir, m.path)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), html)
      }

      const urls = pages.filter((m) => m.inSitemap !== false && !m.noindex)
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        urls.map((m) => `  <url><loc>${esc(abs(m.path))}</loc>${m.lastmod ? `<lastmod>${m.lastmod}</lastmod>` : ''}</url>`).join('\n') + '\n</urlset>\n'
      writeFileSync(join(outDir, 'sitemap.xml'), sitemap)
      writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /search\n\nSitemap: ${base}/sitemap.xml\n`)
      console.log(`[seo] ${pages.length}개 페이지 메타 생성, sitemap ${urls.length}개 URL (base: ${base})`)
    },
  }
}
