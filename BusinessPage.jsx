/**
 * BusinessPage — the studio's own products, presented as its services.
 * Spods is the featured product; FitConnect and KotobaConnect follow.
 */
function BusinessPage({ go }) {
  const DS = window.AboutTheEngineerDesignSystem_78d035;
  const { Badge } = DS;
  const categories = window.PRODUCT_CATEGORIES;
  const isAscii = s => /^[\x00-\x7F]+$/.test(s);

  return (
    <main>
      <PageHero
        kicker="Products — 自社プロダクト" />

      <Container style={{ paddingBottom: 48 }}>
        {categories.map((cat, ci) => {
          const products = window.PRODUCTS.filter(p => p.category === cat.key);
          return (
            <div key={cat.key} style={{ marginTop: ci === 0 ? 0 : 72 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 8 }}>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--neutral-600)' }}>{cat.label}</span>
                <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--neutral-600)' }}>{cat.jp}</span>
              </div>
              <Rule strong />
              {products.length === 0 && (
                <div style={{ padding: '40px 0', fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--text-on-light-muted)' }}>Coming soon</div>
              )}
              {products.map((p, i) => (
                <div key={p.slug}
                  onClick={() => go('product-' + p.slug)}
                  className="rgrid"
                  style={{ display: 'grid', gridTemplateColumns: '0.32fr 1fr auto', gap: 40, alignItems: 'start', padding: '40px 0', borderTop: i === 0 ? 'none' : '1px solid var(--neutral-200)', cursor: 'pointer' }}>
                  <div>
                    {p.listImage ? (
                      <img src={p.listImage} alt={p.name} style={{ display: 'block', width: '100%', height: 'auto' }} />
                    ) : p.logo ? (
                      <img src={p.logo} alt={p.name} style={{ display: 'block', height: 'clamp(52px, 6vw, 80px)', width: 'auto', maxWidth: '100%' }} />
                    ) : (
                      <div style={isAscii(p.name)
                        ? { fontFamily: 'var(--font-product)', fontWeight: 700, textTransform: 'uppercase', fontSize: 'clamp(34px,4vw,52px)', letterSpacing: '0.02em', lineHeight: 0.95, color: 'var(--zinc-950)' }
                        : { fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 'clamp(22px,2.4vw,32px)', letterSpacing: '0.01em', lineHeight: 1.25, wordBreak: 'keep-all', overflowWrap: 'anywhere', color: 'var(--zinc-950)' }}>{p.name}</div>
                    )}
                    <div style={{ marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--neutral-600)' }}>{p.jp}</div>
                  </div>
                  <div>
                    <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.75, color: 'var(--text-on-light-muted)', maxWidth: 560 }}>{p.desc}</p>
                    <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
                      {p.tags.map(t => (
                        <Badge key={t} tone="outline" style={{ color: 'var(--zinc-950)' }}>{t}</Badge>
                      ))}
                    </div>
                  </div>
                  <div style={{ alignSelf: 'center', fontFamily: 'var(--font-body)', fontSize: 22, color: 'var(--zinc-950)' }}>→</div>
                </div>
              ))}
              <Rule />
            </div>
          );
        })}
      </Container>

      {/* Global Life Support — service entry linking to SupportPage */}
      <Container style={{ paddingBottom: 72 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 8 }}>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--neutral-600)' }}>Life Support</span>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--neutral-600)' }}>生活サポート</span>
        </div>
        <Rule strong />
        <div
          onClick={() => go('support')}
          className="rgrid"
          style={{ display: 'grid', gridTemplateColumns: '0.32fr 1fr auto', gap: 40, alignItems: 'start', padding: '40px 0', cursor: 'pointer' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', fontSize: 'clamp(24px,3vw,38px)', letterSpacing: '0.02em', lineHeight: 0.95, color: 'var(--zinc-950)' }}>Global Life Support</div>
            <div style={{ marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--neutral-600)' }}>外国人生活サポート</div>
          </div>
          <div>
            <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.75, color: 'var(--text-on-light-muted)', maxWidth: 560 }}>
              日本での「困った」を多言語でサポート。市役所の手続きや携帯電話の契約など、日々の生活に関する相談に安心の母国語で対応します。チャット・電話・対面、1回500円から。
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
              {['多言語対応', 'チャット相談', '電話相談', '対面相談'].map(t => (
                <Badge key={t} tone="outline" style={{ color: 'var(--zinc-950)' }}>{t}</Badge>
              ))}
            </div>
          </div>
          <div style={{ alignSelf: 'center', fontFamily: 'var(--font-body)', fontSize: 22, color: 'var(--zinc-950)' }}>→</div>
        </div>
        <Rule />
      </Container>

      {/* Global Security Assistant — technical-trouble consultation desk; links to its own page */}
      <Container id="tech-assistant-section" style={{ paddingBottom: 96 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 8 }}>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, fontWeight: 600, letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--neutral-600)' }}>Tech Support</span>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: 13, color: 'var(--neutral-600)' }}>技術トラブル相談</span>
        </div>
        <Rule strong />
        <div
          onClick={() => go('tech-assistant')}
          className="rgrid"
          style={{ display: 'grid', gridTemplateColumns: '0.32fr 1fr auto', gap: 40, alignItems: 'start', padding: '40px 0', cursor: 'pointer' }}>
          <div>
            <img src="assets/global-security-assistant.png" alt="Global Security Assistant" style={{ display: 'block', width: '100%', height: 'auto' }} />
            <div style={{ marginTop: 8, fontFamily: 'var(--font-ui)', fontSize: 12, fontWeight: 600, letterSpacing: 'var(--tracking-wide)', textTransform: 'uppercase', color: 'var(--neutral-600)' }}>技術トラブル相談・セキュリティ診断</div>
          </div>
          <div>
            <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.75, color: 'var(--text-on-light-muted)', maxWidth: 560 }}>
              コード、GAS、Firebase、ドメイン・SSLなどの、「どこに頼めばいいかわからない」技術のトラブルを、原因の切り分けから、解決までお手伝いします。簡易的なセキュリティ診断も行います。初回30分は無料、続きは60分 5,000円（税抜）です。
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 18, flexWrap: 'wrap' }}>
              {['コードの修復', 'GAS', 'Firebase', 'ドメイン・SSL', 'セキュリティ診断'].map(t => (
                <Badge key={t} tone="outline" style={{ color: 'var(--zinc-950)' }}>{t}</Badge>
              ))}
            </div>
            <p style={{ margin: '14px 0 0', maxWidth: 560, fontFamily: 'var(--font-body)', fontSize: 13, lineHeight: 1.8, color: 'var(--neutral-600)' }}>
              ※ セキュリティ診断は、簡易的なチェックです。安全の保証はできません。
            </p>
          </div>
          <div style={{ alignSelf: 'center', fontFamily: 'var(--font-body)', fontSize: 22, color: 'var(--zinc-950)' }}>→</div>
        </div>
        <Rule />
      </Container>
    </main>
  );
}

window.BusinessPage = BusinessPage;
