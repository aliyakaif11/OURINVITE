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
            I don't even know how to put everything in words right now. I'm genuinely, deeply sorry.
            My heart feels heavy thinking about how things turned out between us and how badly I handled
            everything today.
          </p>
          <p>
            I know I made mistakes. I know my attitude, my anger, and my words hurt you. Telling you
            to leave, bringing up breaking up, and not answering your calls were things I should never
            have done. I wish I could go back to those moments and handle everything differently.
            Instead of getting angry, I should have listened. Instead of pushing you away, I should
            have tried to understand you. I'm truly ashamed of the way I reacted.
          </p>
          <p>
            But Aliya, I hope you also remember everything we have shared. We have made so many beautiful
            memories together. We have been through so many arguments, so many difficult moments, and
            so many times when breaking up became part of our conversations. You brought up ending
            things so many times, and there were moments when your words hurt me, when you said things
            about me and even my family that were extremely painful. Still, I kept coming back. Not
            because I didn't get hurt, but because I loved you, valued our bond, and couldn't simply
            throw away everything we had built together.
          </p>
          <p>
            I know I wasn't perfect either. Today, for the second time, I was the one who brought up
            breaking up, and I genuinely regret saying it. I should never have allowed my anger to reach
            that point. I know how painful those words can be, especially when they come from someone
            you love.
          </p>
          <p>
            When you mentioned your ex, his love, his care, and saying you would text him or go to him,
            it hurt me deeply. I became jealous, insecure, and overwhelmed. I reacted with anger, but I
            want you to know that even when something hurts me, I should never make you feel unwanted or
            disposable. I promise I will work on controlling my anger. Even if your past comes up again,
            I will try to respond with patience rather than anger. I want to communicate, not fight.
          </p>
          <p>
            Seeing that you've blocked me on Snapchat hurts, but I understand that you may need distance
            right now. I'm not writing this to force you to unblock me or to make you feel guilty. I just
            wish you could see how much I regret my actions and how much our relationship means to me.
          </p>
          <p>
            Aliya, after everything, I never wanted us to become strangers. I never wanted all those
            beautiful memories to be overshadowed by our anger, ego, and hurtful words. I know an apology
            cannot undo what happened, and I know I cannot ask you to forget your pain just because I'm
            feeling sorry today.
          </p>
          <p>
            I am genuinely sorry for hurting you. I'm sorry for the times I made you cry, for the times
            I made you feel unheard, and for the moments when my anger was louder than my love.
          </p>
          <p>
            I wish we could both understand each other's pain instead of competing over who hurt whom
            more. I don't want a relationship where either of us has to feel afraid of being left every
            time we argue. I want us to learn, grow, respect each other, and handle difficult moments differently.
          </p>
          <p>
            I don't know what you are thinking right now or what you have decided. But please know that
            I never considered our memories meaningless. You mattered to me, our moments mattered to me,
            and what we shared will never be something I can simply pretend didn't happen.
          </p>
          <p className="letter-ending">
            I'm sorry, Aliya. From the deepest part of my heart. I wish I had handled today differently.
            I love you, and I truly hope that someday we can look at each other without all this hurt
            between us.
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
