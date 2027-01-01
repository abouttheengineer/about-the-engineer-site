/**
 * HomePage — centered editorial masthead for the product studio, then a
 * centered "What we do" index (self-products + consulting).
 */
function HomePage({ go }) {
  return (
    <main>
      {/* Masthead */}
      <div className="font-classic">
        <PageHero
          big
          title={<><span style={{ display: 'inline-block' }}>こころでつながる</span><span style={{ display: 'inline-block' }}>テクノロジー</span></>} />
      </div>

      <Container style={{ paddingBottom: 'clamp(120px, 14vw, 180px)', textAlign: 'center' }}>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => go('business')} style={btnSolid}>プロダクトを見る&nbsp;→</button>
          <button onClick={() => go('contact')} style={btnOutline}>お問い合わせ</button>
        </div>
      </Container>

      {/* What we do — three pillars */}
      <div style={{ background: 'var(--neutral-100)', marginBottom: 32 }}>
      <Container style={{ paddingTop: 64, paddingBottom: 112 }}>
        <SectionHead kicker="What we do" title="事業内容" />
        <div className="rgrid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40, maxWidth: 920, margin: '0 auto' }}>
          {[
            ['Product Development', 'プロダクト開発', '自社サービスを、企画から開発・運営まで一貫して手がけます。', 'business'],
            ['Consulting', 'コンサルティング', 'スマホアプリやWEBシステムの開発から、新しいサービスづくりまで、ITの力でお客様のビジネスを支援します。', 'consulting'],
            ['Music', '音楽プロダクション', '楽曲制作から配信、アーティストマネジメントまでを手がけます。', 'music'],
          ].map(([en, jp, desc, dest]) => (
            <div key={en} onClick={dest ? () => go(dest) : undefined}
              style={{ textAlign: 'center', cursor: dest ? 'pointer' : 'default' }}>
              <div style={{
                width: 200, height: 200, margin: '0 auto', borderRadius: '50%',
                border: '1px solid var(--neutral-300)', display: 'flex',
                flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                gap: 10, padding: 12, boxSizing: 'border-box',
              }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: 13, color: 'var(--neutral-600)' }}>{en}</span>
                <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 18, color: 'var(--zinc-950)', textAlign: 'center', wordBreak: 'keep-all' }}>{jp}</span>
              </div>
              <p style={{ margin: '20px auto 0', maxWidth: 240, fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.7, color: 'var(--text-on-light-muted)' }}>{desc}</p>
            </div>
          ))}
        </div>
      </Container>
      </div>

      {/* Product Studio — featured introduction */}
      <SplitSection
        kicker="Product Studio"
        kickerCase="none"
        kickerStyle={{ fontSize: 20 }}
        title="自社サービスの開発・運営"
        body="Actimoをはじめ、自社サービスを企画から開発・運営まで一貫して手がけています。"
        slotId="home-product-studio"
        placeholder="画像をドロップ（プロダクト）"
        action={<button onClick={() => go('business')} style={btnSolid}>プロダクトを見る&nbsp;→</button>} />

      <SplitSection
        reverse
        kicker="Global Music Studio"
        kickerCase="none"
        kickerStyle={{ fontSize: 20 }}
        title="音楽プロダクション事業"
        body="楽曲の企画・制作から配信、所属アーティストのマネジメント、ライブ・イベントの企画運営まで、音楽に関わるすべてを自社で手がけます。"
        slotId="home-intro-music"
        src="assets/gms_logo.png"
        fit="contain"
        mediaBg="var(--zinc-950)"
        placeholder="画像をドロップ（音楽）"
        action={<button onClick={() => go('music')} style={btnSolid}>詳しく見る&nbsp;→</button>} />

      <SplitSection
        id="consulting-section"
        kicker="Consulting"
        kickerCase="none"
        kickerStyle={{ fontSize: 20 }}
        title="アプリ・システム開発支援"
        body="スマホアプリ（iOS）やWEBアプリ（業務用システム等）の開発から、新しいサービスづくりまで、ITの力でお客様のビジネスを支援します。"
        slotId="home-intro-consulting"
        src="assets/01/03.jpeg"
        placeholder="画像をドロップ（コンサルティング）"
        action={<button onClick={() => go('consulting')} style={btnSolid}>コンサルティングについて&nbsp;→</button>} />

      {/* News — recent updates */}
      <Container style={{ paddingTop: 8, paddingBottom: 80 }}>
        <SectionHead kicker="News" />
        <NewsList items={window.NEWS} onItemClick={() => go('news')} />
      </Container>

      {/* About — company story + profile, moved to the bottom of Home */}
      <div id="about-section" style={{ background: 'var(--zinc-950)' }}>
        <Container style={{ paddingTop: 96, paddingBottom: 96 }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <Eyebrow dark style={{ display: 'block', marginBottom: 16 }}>About</Eyebrow>
            <h2 style={{
              margin: 0, fontFamily: 'var(--font-body)', fontWeight: 700,
              fontSize: 'clamp(26px, 3.2vw, 42px)', lineHeight: 1.2, color: 'var(--white)',
            }}>会社概要</h2>
          </div>
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            {[
              ['会社名', '合同会社About the Engineer'],
              ['代表者', 'DOAN LEKAM TANIO'],
              ['所在地', '東京都渋谷区神南１丁目１１−４ ＦＰＧリンクス神南 5階'],
              ['事業内容', 'プロダクト開発／コンサルティング／音楽プロダクション'],
              ['定休日', '毎週水曜日'],
            ].map(([k, v], i, arr) => (
              <div key={k} className="rgrid" style={{
                display: 'grid', gridTemplateColumns: '200px 1fr', gap: 24,
                alignItems: 'baseline', padding: '20px 0',
                borderTop: '1px solid var(--zinc-800)',
                borderBottom: i === arr.length - 1 ? '1px solid var(--zinc-800)' : 'none',
              }}>
                <Eyebrow dark>{k}</Eyebrow>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 16, lineHeight: 1.7, color: 'var(--white)' }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 48 }}>
            <button onClick={() => go('company')} style={btnSolidInverse}>会社について詳しく見る&nbsp;→</button>
          </div>
        </Container>
      </div>

      {/* Message — CEO / representative message */}
      <Container style={{ paddingTop: 96, paddingBottom: 96 }}>
        <SectionHead kicker="Message" title="代表メッセージ" />
        <div className="rgrid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center', maxWidth: 1080, margin: '0 auto' }}>
          <image-slot
            id="home-about-message"
            shape="rect"
            placeholder="画像をドロップ（代表）"
            style={{ width: '100%', height: 'auto', aspectRatio: '4 / 3', display: 'block', background: 'var(--neutral-100)', border: '1px solid var(--neutral-200)' }}
          ></image-slot>
          <div>
            <p style={{
              margin: 0, fontFamily: 'var(--font-body)', fontWeight: 700,
              fontSize: 'clamp(20px, 2.2vw, 26px)', lineHeight: 1.6, color: 'var(--zinc-950)',
            }}>
              ともにつくる。
            </p>
            <p style={{
              margin: '28px 0 0', fontFamily: 'var(--font-body)', fontSize: 16,
              lineHeight: 1.9, color: 'var(--text-on-light-muted)',
            }}>
              世界中の人にとって、よりよいサービスをともにつくっていきたいと考えています。こころでつながるテクノロジー。
            </p>
          </div>
        </div>
      </Container>
    </main>
  );
}

const btnBase = {
  display: 'inline-flex', alignItems: 'center', gap: '0.5em', cursor: 'pointer',
  fontFamily: 'var(--font-display)', fontWeight: 700, textTransform: 'uppercase',
  letterSpacing: 'var(--tracking-wider)', fontSize: 18, padding: '13px 30px',
  whiteSpace: 'nowrap', transition: 'var(--transition-all)',
};
const btnSolid = { ...btnBase, background: 'var(--zinc-950)', color: 'var(--white)', border: '2px solid var(--zinc-950)' };
const btnOutline = { ...btnBase, background: 'transparent', color: 'var(--zinc-950)', border: '2px solid var(--zinc-950)' };
const btnSolidInverse = { ...btnBase, background: 'var(--white)', color: 'var(--zinc-950)', border: '2px solid var(--white)' };

window.HomePage = HomePage;
Object.assign(window, { btnSolid, btnOutline });
