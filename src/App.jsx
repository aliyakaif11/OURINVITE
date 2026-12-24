import { useEffect, useState } from 'react';

const commitments = [
  {
    number: '01',
    title: 'Listening more patiently',
    text: 'I will listen to understand you, not to prepare my answer or defend myself.',
  },
  {
    number: '02',
    title: 'Communicating with calm',
    text: 'I will pause when emotions run high and speak to you with care, honesty, and respect.',
  },
  {
    number: '03',
    title: 'Valuing your feelings',
    text: 'I will never take your heart, your trust, or the space you need for granted.',
  },
];

const sorryRain = [
  'sorry', 'sorry', 'sorry', 'I’m sorry', 'sorry', 'forgive me',
  'sorry', 'sorry', 'I’m sorry', 'sorry', 'sorry', 'please forgive me',
  'sorry', 'sorry', 'sorry', 'I’m sorry', 'sorry', 'forgive me',
  'sorry', 'I’m sorry', 'sorry', 'sorry', 'sorry', 'please forgive me',
  'sorry', 'sorry', 'sorry', 'I’m sorry', 'sorry', 'sorry',
  'sorry', 'please forgive me', 'sorry', 'I’m sorry', 'sorry', 'sorry',
];

function SorryRain() {
  return (
    <div className="sorry-rain" aria-hidden="true">
      {sorryRain.map((text, index) => (
        <span
          className="sorry-drop"
          key={`${text}-${index}`}
          style={{
            '--left': `${(index * 29 + 7) % 100}%`,
            '--delay': `${-(index * 0.73) % 12}s`,
            '--duration': `${9 + (index % 6)}s`,
            '--drift': `${-28 + (index % 9) * 7}px`,
            '--size': `${0.65 + (index % 4) * 0.13}rem`,
          }}
        >
          {text}
        </span>
      ))}
    </div>
  );
}

function Envelope({ onOpen }) {
  const [opening, setOpening] = useState(false);

  const openEnvelope = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onOpen, 1150);
  };

  return (
    <main className={`envelope-screen ${opening ? 'is-opening' : ''}`}>
      <div className="opening-glow" aria-hidden="true" />
      <button className="envelope-wrap" type="button" onClick={openEnvelope} aria-label="Open letter for Aliya">
        <div className="envelope">
          <div className="envelope-back" />
          <div className="letter-peek">
            <span>A</span>
          </div>
          <div className="envelope-front" />
          <div className="envelope-flap" />
          <div className="wax-seal" aria-hidden="true">K</div>
        </div>
        <p className="envelope-kicker">For Aliya — Please open this</p>
        <span className="open-hint">Tap to open</span>
      </button>
    </main>
  );
}

function RevealLetter({ children }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = document.querySelector('[data-letter-card]');
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div data-letter-card className={`letter-card reveal ${visible ? 'is-visible' : ''}`}>
      {children}
    </div>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    document.title = 'For Aliya';
  }, []);

  if (!opened) return <Envelope onOpen={() => setOpened(true)} />;

  return (
    <div className="apology-page">
      <SorryRain />
      <header className="hero">
        <div className="hero-ornament" aria-hidden="true">✦</div>
        <p className="eyebrow">A letter from Kaif</p>
        <h1>I'm truly sorry, Aliya.</h1>
        <p className="subheadline">
          I know I messed up, and I respect your space—I just wanted to leave this here
          because I couldn't let things stay like this without telling you how sorry I am.
        </p>
        <div className="scroll-cue" aria-hidden="true"><span /></div>
      </header>

      <main>
        <RevealLetter>
          <p className="letter-date">With a sincere heart,</p>
          <p>Aliya,</p>
          <p>
            I'm sorry. Truly, deeply sorry. I have been thinking about you, about the moments
            we shared, and about the hurt I caused. I don't want to hide behind excuses or make
            this about how badly I feel. What matters is that I recognize I hurt you, and that
            responsibility belongs to me.
          </p>
          <p>
            I am sorry for the ways I made you feel unheard or unimportant. I am sorry for letting
            my reactions, my words, or my silence add pain to moments that deserved patience and
            tenderness. If I made you question your worth or whether your feelings were safe with
            me, I hate that. You deserve to be met with care, not confusion or hurt.
          </p>
          <p>
            Our bond has meant more to me than I always showed. You are someone I have respected,
            admired, and cared for in ways that feel deeply personal. The thought of losing the
            warmth and honesty we once had weighs heavily on me—not because I am entitled to
            another chance, but because I understand how precious what we shared is. I miss talking
            to you, and I miss the trust, comfort, and connection we built.
          </p>
          <p>
            I understand that you needed space. I understand that my apology cannot immediately
            erase what happened or make you feel safe again. I don't expect you to soften simply
            because I am saying I'm sorry. I want you to take whatever time and distance you need,
            even if that is difficult for me to accept. Your wellbeing and boundaries matter more
            to me than my wish to be close to you.
          </p>
          <p>
            I cannot change the past, but I can be honest about it and choose to grow from it.
            I am not asking you to pretend everything is okay. I am only asking you to know that
            I see where I went wrong, I am ashamed of the hurt I caused, and I am committed to
            becoming someone who responds with more patience, humility, and care.
          </p>
          <p className="letter-ending">
            Whenever you're ready, I'm here. No pressure—I just really miss talking to you.
            Please forgive me.
          </p>
        </RevealLetter>

        <section className="promises" aria-labelledby="promise-title">
          <p className="section-kicker">A promise, not just words</p>
          <h2 id="promise-title">Things I'm sorry for—and will work on</h2>
          <div className="promise-grid">
            {commitments.map((commitment) => (
              <article className="promise-card" key={commitment.number}>
                <span className="promise-number">{commitment.number}</span>
                <h3>{commitment.title}</h3>
                <p>{commitment.text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-mark" aria-hidden="true">K</div>
        <p className="signoff">Always yours, Kaif</p>
        <p>You don't have to reply right now. Just know I'm genuinely sorry.</p>
      </footer>
    </div>
  );
}
