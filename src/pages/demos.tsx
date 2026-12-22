import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import demos from '@site/src/data/demos.json';
import styles from './demos.module.css';

// 程式示範：名稱、介紹、網址全部在 src/data/demos.json。
// 每個程式是獨立網頁，放在 static/demo/<id>/，不經 docs/，也不受網址鎖管理。
// 用普通 <a> 而不用 <Link>：目標是靜態檔案，不是 Docusaurus 路由。

type Names = { [locale: string]: string };

export default function DemosPage(): JSX.Element {
  const { i18n } = useDocusaurusContext();
  const pick = (names: Names) => names[i18n.currentLocale] || names['zh-Hant'];

  return (
    <Layout title={pick(demos.title)} description={pick(demos.intro)}>
      <main className={styles.pageWrapper}>
        <div className="container">
          <header className={styles.header}>
            <h1 className={styles.title}>{pick(demos.title)}</h1>
            <p className={styles.description}>{pick(demos.intro)}</p>
          </header>

          <div className={styles.list}>
            {demos.items.map((item) => (
              <a key={item.id} href={item.url} className={styles.card}>
                <img src={item.image} alt="" width={1200} height={630} className={styles.image} />
                <div className={styles.body}>
                  <h2 className={styles.cardTitle}>{pick(item.title)}</h2>
                  <p className={styles.summary}>{pick(item.summary)}</p>
                  <p className={styles.languages}>{item.languages}</p>
                  <span className={styles.open}>{pick(demos.open)} &rarr;</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
