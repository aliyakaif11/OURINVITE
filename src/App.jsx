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
      { threshold: 0.05 }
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
            I'm truly, deeply sorry for my attitude, my words, and the way I
            treated you. I've been thinking about everything that happened and
            about how much I hurt you. I don't want to make excuses or blame
            circumstances. I know I was wrong, and I take full responsibility
            for the way I behaved.
          </p>

          <p>
            I'm sorry for letting my anger take control of me. I'm sorry for
            telling you to leave, asking you to go, bringing up breaking up,
            and making you feel like walking away was easier for me than
            understanding you. I'm especially sorry for not answering your
            calls. You were trying to reach me, and instead of being there
            for you, I made you feel even more alone. I know that must have
            hurt, and I regret it.
          </p>

          <p>
            I want you to understand what happened inside me, not as an excuse,
            but as something I should have handled differently. When you
            mentioned your ex and said you would text him or go to him, it
            hurt me deeply. I felt jealous, insecure, and overwhelmed, and
            I reacted with anger instead of communicating my feelings.
            But no matter how hurt I felt, I had no right to speak to you
            that way or make you feel unwanted.
          </p>

          <p>
            I promise that even if we ever have a disagreement about your
            past, your ex, his love, his care, or anything connected to him,
            I will not let my anger control my words or actions again.
            I will listen, communicate, and try to understand instead of
            becoming angry, saying hurtful things, or pushing you away.
            You deserve patience, respect, and emotional security.
          </p>

          <p>
            Aliya, our bond means so much more to me than my actions showed
            that day. I never wanted you to feel unimportant, unwanted, or
            like your place in my life could disappear because of one
            argument. I miss our conversations, your calls, our little
            moments, and the warmth we shared. I wish I had handled
            everything with love instead of anger.
          </p>

          <p>
            I understand that saying sorry cannot immediately erase the
            pain I caused. I don't expect you to forget everything or
            pretend nothing happened. I know that rebuilding trust takes
            more than beautiful words. I want to show you through my
            actions that I can be more patient, mature, understanding,
            and careful with your feelings.
          </p>

          <p>
            I cannot change what happened, but I genuinely want to change
            the way I handle things from now on. I don't want my ego,
            jealousy, or anger to hurt the person who means so much to me.
            You deserve a version of me that knows how to listen even
            when things get difficult.
          </p>

          <p className="letter-ending">
            Whenever you're ready, I'm here. Take all the time you need.
            I'm not asking you to forget the hurt overnight. I'm only
            asking you to forgive me when your heart is ready.
            I'm truly sorry, Aliya. I miss you, and I love you.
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
