import { readFile, writeFile } from 'node:fs/promises';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const source = await readFile(resolve(here, 'content.js'), 'utf8');
const privacySource = JSON.parse(await readFile(resolve(here, 'privacy-source.json'), 'utf8'));
if (privacySource.localdrop && privacySource.localdrop['zh-CN']) {
  privacySource.localdrop['zh-Hans'] = privacySource.localdrop['zh-CN'];
  delete privacySource.localdrop['zh-CN'];
}
await writeFile(resolve(here, 'privacy-source.js'), `window.APP_PRIVACY_SOURCE=${JSON.stringify(privacySource)};\n`);

const window = {};
vm.runInNewContext(source, { window });
const { languages, products, productText } = window.APP_CONTENT;
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const locales = Object.keys(languages);
const href = (app, page) => page === 'index' ? 'index.html' : `${page}.html`;

const html = (app, page) => {
  const p = products[app], zh = languages['zh-Hans'];
  const title = page === 'index' ? p.tagline['zh-Hans'] : `${p.name} · ${zh.nav[page === 'privacy' ? 1 : 2]}`;
  const description = p.description['zh-Hans'];
  const menu = ['index','privacy','support'].map((route, i) => `<a href="${href(app, route)}"${page === route ? ' aria-current="page"' : ''}>${zh.nav[i]}</a>`).join('');
  
  const header = `
    <a class="skip" href="#main">跳到主要内容</a>
    <header class="header wrap">
      <div class="brand-group">
        <a class="hub-pill" href="../index.html" title="全部应用">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" width="14" height="14">
            <path d="m15 18-6-6 6-6"/>
          </svg>
          <span>全部应用</span>
        </a>
        <a class="brand" href="index.html">
          <img src="assets/icon.png" alt="${esc(p.name)}" width="38" height="38">
          <span>${esc(p.name)}</span>
        </a>
      </div>
      <nav class="main-nav" aria-label="页面导航">${menu}</nav>
      <div class="tools">
        <label class="language">
          <span class="sr-only">语言</span>
          <select aria-label="语言" data-lang id="top-language">
            ${locales.map(k=>`<option value="${k}" lang="${k}"${k==='zh-Hans'?' selected':''}>${languages[k].name}</option>`).join('')}
          </select>
        </label>
        <button class="theme" type="button" data-theme>浅色</button>
      </div>
    </header>
  `;

  const footerNote = p.footerNote ? (p.footerNote['zh-Hans'] || p.footerNote.en) : (p.platform === 'iOS' 
    ? (app === 'shelflife' ? '管好全家器物与保修，井井有条、安心长久。' : app === 'luxframe' ? '为胶片摄影与暗房创作者打造的专业工具。' : app === 'netpulse' ? '为硬件与网络工程师打造的专业移动工具箱。' : '让两个人的小家，更有温度与安全感。')
    : '为 Mac 用户打造的实用工具。');
  const footer = `
    <footer class="footer wrap">
      <div>
        <a class="footer-brand" href="index.html">${esc(p.name)}</a>
        <p>${esc(footerNote)}</p>
        <a class="email-plain" href="mailto:zipmaster_support@126.com">zipmaster_support@126.com</a>
        <small>© 2026 ${esc(p.name)} · <a href="../index.html" style="color:inherit;text-decoration:underline">全部应用</a></small>
      </div>
      <div class="footer-right">
        <nav class="footer-nav" aria-label="页尾导航">${menu}</nav>
      </div>
    </footer>
  `;

  let main;
  if (page === 'index') {
    const platformTag = p.platformTag ? (p.platformTag['zh-Hans'] || p.platformTag.en) : (p.platform === 'iOS' ? 'iPhone · iOS 18+' : 'macOS');
    const chips = p.factStrip ? p.factStrip['zh-Hans'] : ['在本机处理', '无开发者云账户', '无广告与跟踪'];
    const privacySummaryZh = p.privacySummary ? p.privacySummary['zh-Hans'] : '应用主要在你的 Mac 上运行。除非你主动使用邮件、系统功能或网络共享功能，应用不会把文件内容发送给开发者。';
    const contactPrompt = p.platform === 'iOS' ? '请把问题、应用版本和 iOS 版本发给我们。' : '请把问题、应用版本和 macOS 版本发给我们。';
    const featuresHtml = p.featuresDetail ? p.featuresDetail.map((f, i) => `
      <article class="feature reveal">
        <span class="feature-mark">${String(i+1).padStart(2, '0')}</span>
        <div>
          <h3>${esc(f.title['zh-Hans'])}</h3>
          <p>${esc(f.desc['zh-Hans'])}</p>
        </div>
      </article>
    `).join('') : p.features.map((f, i) => `
      <article class="feature reveal">
        <span class="feature-mark">${String(i+1).padStart(2, '0')}</span>
        <div>
          <h3>${esc(f[0])}</h3>
          <p>${esc(f[0])}</p>
        </div>
      </article>
    `).join('');

    main = `
      <main id="main" class="wrap home">
        <section class="hero reveal">
          <div class="hero-copy">
            <span class="product-tag">${esc(p.name)} ${platformTag}</span>
            <h1>${esc(p.tagline['zh-Hans'])}</h1>
            <p class="intro">${esc(description)}</p>
            <div class="hero-actions">
              <a class="button" href="support.html">隐私与支持 <span aria-hidden="true">→</span></a>
              <a class="quiet-link" href="privacy.html">阅读完整隐私政策</a>
            </div>
          </div>
          <div class="hero-art">
            <div class="art-caption">
              <span>${esc(p.name)}</span>
              <span>${app === 'luxframe' ? 'Apple Watch' : platformTag}</span>
            </div>
            <img src="assets/icon.png" width="220" height="220" alt="${esc(p.name)} 产品图标" fetchpriority="high">
            <div class="art-caption art-bottom">
              <span>${esc(p.features[0][0])}</span>
            </div>
          </div>
        </section>
        
        <section class="fact-strip reveal">
          <div><span>${esc(chips[0])}</span></div>
          <div><span>${esc(chips[1])}</span></div>
          <div><span>${esc(chips[2])}</span></div>
        </section>

        <section class="features-section reveal">
          <div class="section-title">
            <h2>核心功能</h2>
            <p>${esc(description)}</p>
          </div>
          <div class="feature-list">
            ${p.featuresDetail ? p.featuresDetail.map((f, i) => `
              <article class="feature reveal">
                <span class="feature-mark">${String(i+1).padStart(2, '0')}</span>
                <div>
                  <h3>${esc(f.title['zh-Hans'])}</h3>
                  <p>${esc(f.desc['zh-Hans'])}</p>
                </div>
              </article>
            `).join('') : p.features.map((f, i) => `
              <article class="feature reveal">
                <span class="feature-mark">${String(i+1).padStart(2, '0')}</span>
                <div>
                  <h3>${esc(f[0])}</h3>
                  <p>${esc(f[0])}</p>
                </div>
              </article>
            `).join('')}
          </div>
        </section>

        <section class="privacy-callout reveal">
          <div class="callout-symbol" aria-hidden="true"></div>
          <div>
${p.hidePrivacyCalloutLabel ? '' : '            <p class="callout-label">隐私摘要</p>'}
            <h2>${esc(privacySummaryZh)}</h2>
            <a href="privacy.html">阅读隐私政策 →</a>
          </div>
        </section>

        <section class="contact-row reveal">
          <div>
            <h2>需要帮助？</h2>
            <p>${esc(contactPrompt)}</p>
          </div>
          <a class="contact-link" href="mailto:zipmaster_support@126.com">zipmaster_support@126.com ↗</a>
        </section>
      </main>
    `;
  } else if (page === 'privacy') {
    const t = productText[app], idx = 0;
    const netDisclosure = t.network?.[idx] ?? (app === 'localdrop'
      ? 'LocalDrop 会按你的设置向局域网客户端提供共享内容。HTTP 和 FTP 不加密；仅在证书配置后使用 HTTPS。不要向公网开放服务。'
      : app === 'couple'
      ? '小家通过 Apple CloudKit 共享空间在两台设备间私密同步。无自建服务器、无第三方统计或广告追踪 SDK。位置共享默认关闭，仅在主动开启后向伴侣展示最近位置。'
      : app === 'shelflife'
      ? 'ShelfLife 纯离线优先运行。开启个人 iCloud 同步或 Pro 家庭共享时，通过 Apple CloudKit 在私有数据库或受邀家庭成员的共享数据库（上限 40 MB）中传输；开启语音在线识别或所选语言不支持本机识别时，音频经 Apple 语音服务处理；Pro 购买通过 Apple StoreKit 2 通信。无自建数据服务器，无第三方统计或广告追踪 SDK。'
      : app === 'droidbridge'
      ? 'DroidBridge 通过 USB（MTP/ADB）或本地局域网（FTP/WebDAV/网页快传）直接在 Mac 与安卓设备间传输。无开发者中转服务器，不经第三方云端。'
      : app === 'dropsqueeze'
      ? 'DropSqueeze 纯端侧本地运行，不含任何统计分析或广告追踪 SDK。购买与订阅由 Apple StoreKit 官方框架与 App Store 通信，开发者不收集或存储任何付款信息或 Apple ID。'
      : app === 'pastepipe'
      ? 'PastePipe 默认纯本地离线处理，无开发者运营的云端账户或追踪服务器。若主动开启可选的私有 iCloud 同步，文本历史与片段通过 Apple CloudKit 同步至你个人的私有数据库，可随时关闭。'
      : app === 'netpulse'
      ? 'NetPulse 仅在你的本地网络与蓝牙范围内直接与目标设备通信，无自建数据服务器，不含第三方统计或广告追踪 SDK。按你主动触发：测速直连 Cloudflare、可选 DoH 查询直连 Google Public DNS、公开注册查询直连 IANA RDAP / WHOIS、OUI 字典直连 standards-oui.ieee.org（请求不含任何 MAC 地址）。可选 Pro 机位同步仅通过你的 Apple CloudKit 私有数据库传输已剥离账号密码与参数的地址，内购由 Apple StoreKit 2 处理。'
      : app === 'vertiplay'
      ? 'VertiPlay 仅在你添加服务器后直接连接你配置的 Jellyfin、Emby、Plex 或 WebDAV / OpenList 服务器。无自建中转云端、无开发者账号体系，不含任何第三方统计或广告追踪 SDK。'
      : '应用不提供开发者运营的云同步或广告跟踪服务。系统功能及第三方服务仅在你主动使用时参与。');
    const sections = [
      ['应用处理的信息', t.body[idx]],
      ['本机保存与权限', t.local[idx]],
      ['网络与第三方服务', netDisclosure],
      ['保留、删除与联系', t.retention?.[idx] ?? '你可以在应用提供的设置中清除相关历史或缓存；本机数据也可随卸载应用或移除其数据而删除。邮件支持内容仅在你主动发送后由支持团队收到。']
    ];
    const archived = privacySource[app] || {}, archiveLang = archived['zh-Hans'] ? 'zh-Hans' : archived.en ? 'en' : Object.keys(archived)[0];
    const sourceTitle = archiveLang === 'zh-Hans' ? '展开详细条款 · 简体中文' : archiveLang === 'zh-Hant' ? '展开详细条款 · 繁體中文' : '展开详细条款 · English';
    const archiveBody = (archived[archiveLang] || []).map(item => `<p>${esc(item.text)}</p>`).join('');
    const privacySummaryZh = p.privacySummary ? p.privacySummary['zh-Hans'] : '应用主要在你的 Mac 上运行。除非你主动使用邮件、系统功能或网络共享功能，应用不会把文件内容发送给开发者。';
    
    main = `
      <main id="main" class="wrap privacy-page">
        <section class="legal-head reveal">
          <h1>${esc(p.name)} · 隐私政策</h1>
          <p class="intro">本政策说明应用处理的信息、保存位置和你的选择。实际处理取决于你启用的功能。</p>
          <p class="date">${esc(p.privacyUpdated?.['zh-Hans'] ?? '网站更新日期：2026 年 10 月 20 日')}</p>
        </section>
        
        <section class="policy-summary reveal">
          <span class="summary-dot" aria-hidden="true"></span>
          <div>
            <p>隐私摘要</p>
            <h2>${esc(privacySummaryZh)}</h2>
          </div>
        </section>

        <div class="legal-grid">
          <aside class="toc">
            <p>本页内容</p>
            ${sections.map((s, i) => `<a href="#topic-${i+1}">${s[0]}</a>`).join('')}
          </aside>
          <article class="legal-copy">
            ${sections.map((s, i) => `
              <section id="topic-${i+1}" class="reveal">
                <h2>${s[0]}</h2>
                <p>${esc(s[1])}</p>
                ${i === 3 ? `<p>如有疑问，请联系支持团队：</p><a class="email-plain" href="mailto:zipmaster_support@126.com">zipmaster_support@126.com</a>` : ''}
              </section>
            `).join('')}
            <p class="legal-note">本页面为产品隐私说明，不替代适用法律规定。</p>
            <details class="source-policy reveal">
              <summary>${sourceTitle}</summary>
              <p class="source-note">以下为产品已有的详细政策原文。</p>
              <div class="source-copy">${archiveBody}</div>
            </details>
          </article>
        </div>
      </main>
    `;
  } else {
    const contactPrompt = p.platform === 'iOS' ? '请把问题、应用版本和 iOS 版本发给我们。' : '请把问题、应用版本和 macOS 版本发给我们。';
    const privacySummaryZh = p.privacySummary ? p.privacySummary['zh-Hans'] : '应用主要在你的 Mac 上运行。除非你主动使用邮件、系统功能或网络共享功能，应用不会把文件内容发送给开发者。';
    const faqList = p.customFaq ? p.customFaq['zh-Hans'] : [
      { q: '应用会把我的文件上传吗？', a: productText[app].body[0] },
      { q: '如何联系支持？', a: '请邮件说明应用和 ' + (p.platform === 'iOS' ? 'iOS' : 'macOS') + ' 版本、操作步骤及完整错误提示；不要附上密码或私人文件。' },
      { q: '我可以在哪里了解数据处理？', a: '应用主要在本机处理。详细信息请查看隐私政策。' }
    ];

    main = `
      <main id="main" class="wrap support-page">
        <section class="support-hero reveal">
          <div>
            <h1>${esc(p.name)} · 技术支持</h1>
            <p class="intro">查看常见问题，或直接通过电子邮件联系我们。</p>
          </div>
          <aside class="contact-card">
            <p>需要帮助？</p>
            <h2>${esc(contactPrompt)}</h2>
            <a class="button" href="mailto:zipmaster_support@126.com?subject=${encodeURIComponent(p.name+' 支持请求')}">发送邮件 ↗</a>
            <a class="email-plain" href="mailto:zipmaster_support@126.com">zipmaster_support@126.com</a>
            <button class="copy" type="button" data-copy>复制邮箱</button>
            <span class="copy-status" aria-live="polite" role="status"></span>
          </aside>
        </section>

        <section class="faq-section reveal">
          <div>
            <h2>常见问题</h2>
            <p>以下信息可以帮助你快速排查。</p>
          </div>
          <div class="faq-list">
            ${p.customFaq ? p.customFaq['zh-Hans'].map(item => `<details class="reveal">
                <summary>${esc(item.q)}</summary>
                <p>${esc(item.a)}</p>
              </details>
            `).join('') : `<details class="reveal">
              <summary>应用会把我的文件上传吗？</summary>
              <p>${esc(productText[app].body[0])}</p>
            </details>
            <details class="reveal">
              <summary>如何联系支持？</summary>
              <p>请邮件说明应用和 macOS 版本、操作步骤及完整错误提示；不要附上密码或私人文件。</p>
            </details>
            <details class="reveal">
              <summary>我可以在哪里了解数据处理？</summary>
              <p>应用主要在本机处理。详细信息请查看隐私政策。</p>
            </details>`}
          </div>
        </section>

        <section class="support-bottom reveal">
          <div>
            <h2>隐私与数据处理</h2>
            <p>阅读各项信息处理方式、权限和你的选择。</p>
          </div>
          <a href="privacy.html">阅读完整隐私政策 →</a>
        </section>
      </main>
    `;
  }

  const styleVersion = app === 'pastepipe' ? '20261211c' : '20261107';
  const assets = `<link rel="stylesheet" href="../shared/site.css?v=${styleVersion}">`;
  const scriptVersion = app === 'luxframe' ? '20261211a' : app === 'pastepipe' ? '20261211c' : '20261107';
  const scripts = `<script defer src="../shared/privacy-source.js?v=${scriptVersion}"></script><script defer src="../shared/content.js?v=${scriptVersion}"></script><script defer src="../shared/site.js?v=${scriptVersion}"></script>`;
  return `<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#090d14"><meta name="description" content="${esc(description)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><title>${esc(title)}</title>${assets}</head><body data-app="${app}" data-page="${page}">${header}${main}${footer}${scripts}</body></html>\n`;
};

for (const app of Object.keys(products)) {
  for (const page of ['index', 'privacy', 'support']) {
    await writeFile(resolve(root, app, `${page}.html`), html(app, page));
  }
}
console.log(`Generated ${Object.keys(products).length * 3} pages for ${locales.length} languages.`);
