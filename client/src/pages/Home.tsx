import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Copy,
  ChevronDown,
  CircleHelp,
  Gamepad2,
  Headphones,
  LockKeyhole,
  ScanLine,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";

type GameKey = "bgmi" | "freefire";
type Pack = { id: string; amount: string; bonus: string; price: number | null; label?: string };
type Game = {
  key: GameKey;
  short: string;
  title: string;
  currency: string;
  art: string;
  subtitle: string;
  packs: Pack[];
};

const games: Game[] = [
  {
    key: "bgmi",
    short: "BGMI",
    title: "Battlegrounds Mobile India",
    currency: "UC",
    art: "/assets/bgmi-art.jpg",
    subtitle: "UC top-up · India",
    packs: [
      { id: "b-60", amount: "60 + 6", bonus: "UC", price: 75 },
      { id: "b-300", amount: "300 + 60", bonus: "UC", price: 380, label: "POPULAR" },
      { id: "b-600", amount: "600 + 120", bonus: "UC", price: 750 },
      { id: "b-1500", amount: "1,500 + 450", bonus: "UC", price: 1900 },
      { id: "b-3000", amount: "3,000 + 1,050", bonus: "UC", price: 3800 },
      { id: "b-6000", amount: "6,000 + 2,400", bonus: "UC", price: 7500 },
    ],
  },
  {
    key: "freefire",
    short: "FREE FIRE",
    title: "Garena Free Fire",
    currency: "Diamonds",
    art: "/assets/free-fire-art.png",
    subtitle: "Diamond top-up · India",
    packs: [
      { id: "f-100", amount: "100", bonus: "Diamonds", price: null },
      { id: "f-310", amount: "310", bonus: "Diamonds", price: null, label: "POPULAR" },
      { id: "f-520", amount: "520", bonus: "Diamonds", price: null },
      { id: "f-1060", amount: "1,060", bonus: "Diamonds", price: null },
      { id: "f-2180", amount: "2,180", bonus: "Diamonds", price: null },
      { id: "f-5600", amount: "5,600", bonus: "Diamonds", price: null },
    ],
  },
];

const money = (amount: number | null) => amount === null ? "Price pending" : `₹${amount.toLocaleString("en-IN")}`;
export default function Home() {
  const [gameKey, setGameKey] = useState<GameKey>("bgmi");
  const game = games.find((item) => item.key === gameKey) ?? games[0];
  const [selectedPackId, setSelectedPackId] = useState(game.packs[1].id);
  const [playerId, setPlayerId] = useState("");
  const [playerIdError, setPlayerIdError] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [vpaCopied, setVpaCopied] = useState(false);
  const selectedPack = useMemo(
    () => game.packs.find((pack) => pack.id === selectedPackId) ?? game.packs[0],
    [game, selectedPackId],
  );

  const chooseGame = (key: GameKey) => {
    const next = games.find((item) => item.key === key) ?? games[0];
    setGameKey(key);
    setSelectedPackId(next.packs[1].id);
    setPlayerIdError("");
  };

  const reviewOrder = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = playerId.trim();
    if (trimmed.length < 5) {
      setPlayerIdError("Enter a Player ID with at least 5 characters to preview this order.");
      return;
    }
    setPlayerIdError("");
    setCheckoutOpen(true);
  };

  const copyVpa = async () => {
    try {
      await navigator.clipboard.writeText("suraj41999@fam");
      setVpaCopied(true);
      window.setTimeout(() => setVpaCopied(false), 1600);
    } catch {
      setVpaCopied(false);
    }
  };

  return (
    <div className="storefront">
      <div className="announcement"><span className="announcement-dot" /> PREVIEW BUILD <span className="announcement-divider">/</span> BGMI BASE RATES · FREE FIRE PRICE PENDING</div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Suraj Top Up home">
          <span className="brand-mark"><span /><span /><span /></span>
          <span className="brand-copy"><strong>SURAJ<span>DROP</span></strong><small>GAME TOP-UP STORE</small></span>
        </a>
        <button className="mobile-menu-button" aria-label="Toggle menu" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}><ChevronDown size={19} /></button>
        <nav className={mobileMenuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <a href="#store" onClick={() => setMobileMenuOpen(false)}>Shop games</a>
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How it works</a>
          <a href="#help" onClick={() => setMobileMenuOpen(false)}>Help</a>
        </nav>
        <a href="#store" className="header-cta">Pick your game <ArrowUpRight size={15} /></a>
      </header>

      <main id="top">
        <section className="hero-shell">
          <div className="hero-art" aria-hidden="true"><img src="/manus-storage/public/async-images/ziqEHjFf7G5xmrhQgHR7Dz/image-1.webp" alt="" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "/assets/bgmi-art.jpg"; }} /></div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-grid-lines" aria-hidden="true" />
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-dash" /> BUILT FOR THE NEXT DROP</div>
            <h1>LOAD UP.<br /><em>DROP IN.</em></h1>
            <p>UC and diamonds for your next big play.<br className="desktop-break" /> Pick a pack, add your Player ID, you’re set.</p>
            <a href="#store" className="lime-button">Choose your game <ArrowRight size={17} /></a>
            <div className="hero-note"><Sparkles size={14} /> PREVIEW STORE <span>·</span> India</div>
          </div>
          <div className="hero-side-label"><span>01</span> / TOP-UP ZONE</div>
          <div className="hero-corner-tag"><span className="corner-pulse" /> READY WHEN YOU ARE</div>
        </section>

        <section className="quick-facts" aria-label="Store preview information">
          <div className="fact-item"><span className="fact-icon"><Gamepad2 size={16} /></span><span><strong>2 games</strong><small>One quick shop</small></span></div>
          <div className="fact-item"><span className="fact-icon"><Zap size={16} /></span><span><strong>Simple flow</strong><small>Choose · ID · review</small></span></div>
          <div className="fact-item"><span className="fact-icon"><ShieldCheck size={16} /></span><span><strong>Preview only</strong><small>No money collected</small></span></div>
          <div className="facts-right">REFERENCE PRICES <span>—</span> FF PRICE PENDING</div>
        </section>

        <section className="store-section" id="store">
          <div className="section-heading">
            <div><div className="eyebrow dark-eyebrow"><span className="eyebrow-dash" /> THE DROP MENU</div><h2>Choose your <em>loadout.</em></h2></div>
            <div className="section-aside">Pick a game to see its available pack tiers.<br />Your Player ID stays in this browser preview.</div>
          </div>

          <div className="shop-layout">
            <aside className="game-rail" aria-label="Select game">
              <div className="rail-caption"><span>01</span> SELECT GAME</div>
              {games.map((item, index) => (
                <button key={item.key} className={`game-choice ${gameKey === item.key ? "active" : ""}`} onClick={() => chooseGame(item.key)} aria-pressed={gameKey === item.key}>
                  <span className={`game-thumb ${item.key}`}><img src={item.art} alt="" /></span>
                  <span className="game-choice-copy"><strong>{item.short}</strong><small>{item.subtitle}</small></span>
                  <span className="game-choice-arrow"><ArrowUpRight size={16} /></span>
                  <span className="game-index">0{index + 1}</span>
                </button>
              ))}
              <div className="game-rail-help"><CircleHelp size={16} /><span>Not sure which ID to use?<br /><a href="#help">See the quick guide <ArrowUpRight size={12} /></a></span></div>
            </aside>

            <div className="pack-panel">
              <div className="pack-panel-head">
                <div><div className="rail-caption"><span>02</span> PICK A PACK</div><h3>{game.currency}<span> / {game.short}</span></h3></div>
                <div className="currency-chip">INR <span>₹</span></div>
              </div>
              <div className="pack-grid" role="radiogroup" aria-label={`Select ${game.short} ${game.currency} package`}>
                {game.packs.map((pack) => (
                  <button key={pack.id} className={`pack-card ${selectedPackId === pack.id ? "selected" : ""}`} onClick={() => { setSelectedPackId(pack.id); setPlayerIdError(""); }} role="radio" aria-checked={selectedPackId === pack.id}>
                    {pack.label && <span className="pack-badge">{pack.label}</span>}
                    <span className="pack-token"><span className="token-glyph">✦</span><strong>{pack.amount}</strong></span>
                    <span className="pack-unit">{pack.bonus}</span>
                    <span className="pack-offer">+460 BONUS {game.currency.toUpperCase()}</span>
                    <span className="pack-price">{money(pack.price)} <small>{pack.price === null ? "PENDING" : "BASE RATE"}</small></span>
                    <span className="pack-select-mark" aria-hidden="true">{selectedPackId === pack.id ? "✓" : "+"}</span>
                  </button>
                ))}
              </div>
              <div className="demo-price-note"><span className="tiny-lime-dot" />{game.key === "bgmi" ? " BGMI reference rates from Swag; confirm before launch." : " Free Fire pack sizes are indicative; price/source pending."}</div>
            </div>

            <aside className="order-panel">
              <div className="order-panel-top"><span className="rail-caption"><span>03</span> PLAYER DETAILS</span><span className="step-state">YOUR TURN <ArrowDownRight size={13} /></span></div>
              <form onSubmit={reviewOrder} noValidate>
                <label className="field-label" htmlFor="player-id">{game.short} Player ID</label>
                <div className={`player-input-wrap ${playerIdError ? "has-error" : ""}`}><input id="player-id" type="text" inputMode="text" autoComplete="off" maxLength={32} value={playerId} onChange={(event) => { setPlayerId(event.target.value); setPlayerIdError(""); }} placeholder="Enter your Player ID" aria-describedby={playerIdError ? "player-error" : "player-hint"} /><span className="id-prefix">ID</span></div>
                {playerIdError ? <div className="field-error" id="player-error">{playerIdError}</div> : <div className="field-hint" id="player-hint">Double-check before you continue. No password needed.</div>}
                <div className="summary-title">YOUR PICK <span>ORDER SUMMARY</span></div>
                <div className="summary-line"><span>{game.short} {selectedPack.amount} {game.currency} + 460 bonus {game.currency}</span><strong>{money(selectedPack.price)}</strong></div>
                <div className="summary-line muted-line"><span>Taxes & final fees</span><strong>Not calculated</strong></div>
                <div className="summary-total"><span>Estimated total <small>{selectedPack.price === null ? "PENDING" : "BASE"}</small></span><strong>{money(selectedPack.price)}</strong></div>
                <button className="checkout-button" type="submit">Review order <ArrowRight size={17} /></button>
                <div className="secure-note"><LockKeyhole size={13} /> Preview only — this will not charge you</div>
              </form>
            </aside>
          </div>
        </section>

        <section className="steps-section" id="how-it-works">
          <div className="steps-title"><div className="eyebrow dark-eyebrow"><span className="eyebrow-dash" /> THREE MOVES</div><h2>Easy as <em>GG.</em></h2><p>This prototype shows the shopping flow.<br />No top-ups or payments are processed.</p></div>
          <div className="steps-list">
            <div className="step-row"><span className="step-number">01</span><span className="step-icon"><Gamepad2 size={20} /></span><div><strong>Choose the game</strong><p>BGMI or Free Fire. Then pick the pack you want.</p></div><ArrowUpRight className="step-arrow" size={17} /></div>
            <div className="step-row"><span className="step-number">02</span><span className="step-icon"><BadgeCheck size={20} /></span><div><strong>Enter your Player ID</strong><p>Use your in-game ID only. Never share a password.</p></div><ArrowUpRight className="step-arrow" size={17} /></div>
            <div className="step-row"><span className="step-number">03</span><span className="step-icon"><ScanLine size={20} /></span><div><strong>Review the preview</strong><p>The QR opens your UPI app. Do not pay until rates and delivery are confirmed.</p></div><ArrowUpRight className="step-arrow" size={17} /></div>
          </div>
        </section>

        <section className="help-strip" id="help"><div className="help-icon"><Headphones size={19} /></div><div><strong>Need a hand?</strong><span>No live support or order system is connected yet.</span></div><a href="#store">Back to packs <ArrowUpRight size={15} /></a></section>
      </main>

      <footer className="site-footer"><a className="footer-brand" href="#top"><span className="brand-mark small-mark"><span /><span /><span /></span><strong>SURAJ<span>DROP</span></strong></a><p>Independent storefront preview; BGMI and Free Fire are trademarks of their respective owners. Not affiliated with either publisher.</p><div className="footer-meta"><span>© 2026 SURAJ DROP</span><span>PREVIEW ONLY <span className="tiny-lime-dot" /></span></div></footer>

      {checkoutOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCheckoutOpen(false); }}>
        <section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
          <button className="modal-close" aria-label="Close order preview" onClick={() => setCheckoutOpen(false)}><X size={19} /></button>
          <div className="modal-kicker"><span className="eyebrow-dash" /> ORDER PREVIEW · NOT A REAL ORDER</div>
          <h2 id="checkout-title">Review your <em>drop.</em></h2>
          <p className="modal-lede">This is a visual preview only. Nothing will be charged or delivered.</p>
          <div className="modal-order-card"><div className="modal-game-image"><img src={game.art} alt="" /></div><div className="modal-order-copy"><small>{game.short} · {game.currency}</small><strong>{selectedPack.amount} {selectedPack.bonus} + 460 bonus {game.currency}</strong><span>Player ID: {playerId.trim()}</span></div><div className="modal-price">{money(selectedPack.price)}<small>{selectedPack.price === null ? "PENDING" : "BASE RATE"}</small></div></div>
          <div className="payment-preview-head"><span><ScanLine size={16} /> UPI QR PAYMENT</span><b>AMOUNT NOT ENCODED</b></div>
          <div className="qr-suite">
            <div className="qr-frame"><span className="qr-frame-corner corner-tl" /><span className="qr-frame-corner corner-tr" /><span className="qr-frame-corner corner-bl" /><span className="qr-frame-corner corner-br" /><img className="upi-qr-image" src="/assets/suraj-upi-qr.png" alt="Scannable UPI QR for suraj41999@fam; no amount is encoded" /></div>
            <div className="qr-payee"><span>PAYEE UPI ID</span><div className="upi-id-row"><code>suraj41999@fam</code><button type="button" onClick={copyVpa} aria-label="Copy UPI ID"><Copy size={13} /> {vpaCopied ? "COPIED" : "COPY"}</button></div></div>
            <div className="qr-network">SCAN WITH A UPI APP <span>·</span> BHIM · BANK APPS</div>
          </div>
          <div className="qr-warning"><LockKeyhole size={15} /><span>QR mein amount nahi hai. <strong>Prices aur top-up fulfilment confirm hone tak payment na karein.</strong></span></div>
          <div className="modal-buttons"><button className="modal-back" onClick={() => setCheckoutOpen(false)}>Go back and edit</button><button className="modal-disabled" disabled aria-disabled="true">Payment unavailable <LockKeyhole size={14} /></button></div>
        </section>
      </div>}
    </div>
  );
}
