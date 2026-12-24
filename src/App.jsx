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
          I know I hurt you, and I take full responsibility for my reactions and the way I treated you.
        </p>
        <div className="scroll-cue" aria-hidden="true"><span /></div>
      </header>

      <main>
        <RevealLetter>
          <p className="letter-date">With a sincere heart,</p>
          <p>Aliya,</p>
          <p>
            I'm truly, deeply sorry for my attitude, my reactions, and the way I treated you.
            I know I hurt you, and honestly, I regret every moment I made you feel that you weren't
            important to me.
          </p>
          <p>
            I am sorry for telling you to leave, for bringing up breaking up, for asking you to go
            away, and especially for not picking up your calls when you needed me. Instead of listening
            to you, understanding you, and handling the situation with maturity, I let my anger take
            control. I know I made everything worse, and I take full responsibility for that.
          </p>
          <p>
            I want to be honest about something. When you mentioned your ex, saying you would text
            him or go to him, it hurt me deeply. I became angry and overwhelmed, and I reacted in a
            way I should never have. But Aliya, that is an explanation of what I felt, not an excuse
            for what I did. No matter how hurt, jealous, or angry I felt, I had no right to speak to
            you that way, push you away, or ignore your calls.
          </p>
          <p>
            I promise you that even if something like this comes up again, even if you mention your
            ex, his love, his care, or anything connected to your past, I will not react with anger
            like this. I will not lose my temper, threaten to leave, tell you to go, or make you feel
            that our relationship can be thrown away in a moment of anger. I will learn to communicate
            instead of reacting. You deserve patience, understanding, and emotional security.
          </p>
          <p>
            I never wanted to make you feel unwanted or make you question your place in my life.
            But I understand that my actions may have made you feel exactly that, and I'm genuinely sorry.
          </p>
          <p>
            Aliya, please forgive me. I'm not asking you to forget everything immediately or pretend
            that nothing happened. I just want you to know that I recognise my mistakes, I regret
            hurting you, and I genuinely want to change the way I handle things.
          </p>
          <p>
            You mean so much to me. I don't want my ego, anger, or immature reactions to destroy
            something that is precious to me. I miss your calls, our conversations, our warmth, and
            the happiness we share.
          </p>
          <p>
            I'm sorry, Aliya. Not just for what happened, but for making you feel hurt by someone who
            should have made you feel loved and safe.
          </p>
          <p className="letter-ending">
            I love you, and I hope one day my actions will make you feel that more than my words ever could.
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
        <p>I hope one day my actions will make you feel loved and safe.</p>
      </footer>
    </div>
  );
}
