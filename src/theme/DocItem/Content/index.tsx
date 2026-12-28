/**
 * 包裝 Docusaurus 原本的文章內容（swizzle --wrap，不是 eject）。
 * 文章 YAML 有 `updates:` 時，在文章頂部顯示「後續更新」框；沒有就照原樣顯示。
 *
 * updates:
 *   - date: "2026-12-28"          # 必填，YYYY-MM-DD，請加引號
 *     text: "一句說明"             # 必填
 *     link: /docs/<slug>           # 選填：站內頁面 /docs/...，同頁小節 #標題，或 https://...
 *
 * 新的排在最上面。標題文字在 i18n/<locale>/code.json 的 mythogen.docUpdates.title。
 */
import React, {type ReactNode} from 'react';
import Content from '@theme-original/DocItem/Content';
import type ContentType from '@theme/DocItem/Content';
import type {WrapperProps} from '@docusaurus/types';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import styles from './styles.module.css';

type Props = WrapperProps<typeof ContentType>;

type DocUpdate = {date: string; text: string; link?: string};

const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function toIsoDate(value: unknown): string | null {
  // YAML 未加引號的日期會變成 Date，經 JSON 後是 "2026-12-28T00:00:00.000Z"。
  const s = value instanceof Date ? value.toISOString() : String(value ?? '');
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s.trim());
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
}

function formatDate(iso: string, locale: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (locale === 'en') {
    return `${EN_MONTHS[m - 1]} ${d}, ${y}`;
  }
  return `${y} 年 ${m} 月 ${d} 日`;
}

function readUpdates(raw: unknown): DocUpdate[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  const list: DocUpdate[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const {date, text, link} = item as Record<string, unknown>;
    const iso = toIsoDate(date);
    if (!iso || typeof text !== 'string' || !text.trim()) continue;
    list.push({
      date: iso,
      text: text.trim(),
      link: typeof link === 'string' && link.trim() ? link.trim() : undefined,
    });
  }
  // 新的排先；同一日保留 YAML 的次序。
  return list
    .map((u, i) => ({u, i}))
    .sort((a, b) => (a.u.date === b.u.date ? a.i - b.i : a.u.date < b.u.date ? 1 : -1))
    .map(({u}) => u);
}

function UpdateText({update}: {update: DocUpdate}): ReactNode {
  const {link, text} = update;
  if (!link) {
    return text;
  }
  if (link.startsWith('#')) {
    return <a href={link}>{text}</a>;
  }
  return <Link to={link}>{text}</Link>;
}

export default function ContentWrapper(props: Props): ReactNode {
  const {frontMatter} = useDoc();
  const {i18n} = useDocusaurusContext();
  const updates = readUpdates((frontMatter as Record<string, unknown>).updates);

  return (
    <>
      {updates.length > 0 && (
        <aside className={styles.updates} aria-labelledby="doc-updates-title">
          <p id="doc-updates-title" className={styles.title}>
            <Translate id="mythogen.docUpdates.title" description="Heading of the box listing later updates to an article">
              後續更新
            </Translate>
          </p>
          <ul className={styles.list}>
            {updates.map((u, i) => (
              <li key={`${u.date}-${i}`} className={styles.item}>
                <time className={styles.date} dateTime={u.date}>
                  {formatDate(u.date, i18n.currentLocale)}
                </time>
                <span className={styles.text}>
                  <UpdateText update={u} />
                </span>
              </li>
            ))}
          </ul>
        </aside>
      )}
      <Content {...props} />
    </>
  );
}
