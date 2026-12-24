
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
            '--delay': `${-((index * 0.73) % 12)}s`,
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

      <button
        className="envelope-wrap"
        type="button"
        onClick={openEnvelope}
        aria-label="Open letter for Aliya"
        disabled={opening}
      >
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
    <div
      data-letter-card
      className={`letter-card reveal ${visible ? 'is-visible' : ''}`}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    document.title = 'For Aliya';
  }, []);

  if (!opened) {
    return <Envelope onOpen={() => setOpened(true)} />;
  }

  return (
    <div className="apology-page">
      <SorryRain />

      <header className="hero">
        <div className="hero-ornament" aria-hidden="true">✦</div>
        <p className="eyebrow">A letter from Kaif</p>
        <h1>I'm truly sorry, Aliya.</h1>

        <p className="subheadline">
          I know I hurt you, and I take responsibility for my
          reactions and the way I treated you.
        </p>

        <div className="scroll-cue" aria-hidden="true">
          <span />
        </div>
      </header>

      <main>
        <RevealLetter>
          <p className="letter-date">With a sincere heart,</p>
          <p>Aliya,</p>

          <p>
            I don't even know how to put everything into words right now.
            I'm genuinely, deeply sorry. My heart feels heavy thinking
            about how things turned out today and how badly I handled
            that moment. I wish I had chosen patience over anger and
            understanding over my emotions.
          </p>

          <p>
            I'm sorry for my attitude, my reactions, and especially for
            saying "Haan, go jaao" when things became heated. I know
            those words could have made you feel unwanted, as if I was
            asking you to walk away from my life. That is not how I
            wanted you to feel. I should have calmed down, listened to
            you, and spoken with love instead of reacting in anger.
            I'm also sorry for not answering your calls and making
            an already painful situation even worse.
          </p>

          <p>
            Aliya, I hope you remember everything we have shared.
            We have created so many beautiful memories together.
            We have laughed, cared for each other, made plans, and
            experienced moments that will always mean something to me.
            We've also gone through countless arguments and difficult
            situations. There have been many times when you brought
            up breaking up, even when I wasn't ready to give up on us.
            There were moments when your words hurt me deeply,
            especially when things were said about me and my family.
            Those things affected me too, but I kept coming back
            because I valued you, loved you, and believed in our bond.
          </p>

          <p>
            I'm not saying this to count your mistakes or make you
            feel guilty. I just want you to understand that both of
            us have been hurt. I know I have made mistakes too, and
            I never want us to reach a point where we keep hurting
            each other instead of trying to understand one another.
          </p>

          <p>
            When you mentioned your ex, his love, his care, and said
            you would text him or go to him, it hurt me deeply.
            I became jealous, insecure, and overwhelmed. I let those
            emotions turn into anger, and I reacted badly.
            But Aliya, even when something hurts me, I should know
            how to express it without hurting you in return.
            I'm genuinely sorry for that.
          </p>

          <p>
            I want to promise you something. Even if your past,
            your ex, his love, or his care comes up again, I will
            try to remain calm. I won't let jealousy or anger control
            my words. I will listen, communicate, and try to understand
            rather than react emotionally. I want to become better
            at handling difficult conversations because you deserve
            patience and respect.
          </p>

          <p>
            Seeing that you've blocked me on Snapchat hurts, but
            I understand that you may need space. I'm not writing
            this to pressure you to unblock me or respond immediately.
            I just wish you could understand how much I regret the
            way I handled today.
          </p>

          <p>
            Aliya, after everything we've been through, I never
            wanted us to become strangers. I never wanted our
            beautiful memories to be overshadowed by anger, ego,
            misunderstandings, and words we wish we could take back.
            You have been such an important part of my life, and
            what we shared was never ordinary to me.
          </p>

          <p>
            I know an apology cannot erase the pain. I know saying
            sorry is not enough to rebuild trust. I want to show
            through my actions that I can be more patient, mature,
            understanding, and careful with your feelings.
            And I hope we can both learn to protect each other's
            hearts instead of hurting each other during arguments.
          </p>

          <p>
            I don't want us to compete over who made more mistakes.
            I want us to understand each other's pain. I want a
            relationship where neither of us has to feel unwanted,
            disrespected, or afraid of losing the other whenever
            things become difficult.
          </p>

          <p>
            I wish I could take back those words and handle today
            differently. I cannot change what happened, but I can
            take responsibility and work on myself. Please don't
            think that one moment of anger means our memories or
            everything I feel for you have become meaningless.
          </p>

          <p className="letter-ending">
            I'm truly, deeply sorry, Aliya. From the bottom of my
            heart, I hope you can forgive me when you're ready.
            Take all the time you need. I miss our conversations,
            our little moments, our laughter, and the connection
            we shared. I love you, and I genuinely wish we could
            find our way back to understanding each other.
          </p>
        </RevealLetter>

        <section className="promises" aria-labelledby="promise-title">
          <p className="section-kicker">A promise, not just words</p>

          <h2 id="promise-title">
            Things I'm sorry for—and will work on
          </h2>

          <div className="promise-grid">
            {commitments.map((commitment) => (
              <article
                className="promise-card"
                key={commitment.number}
              >
                <span className="promise-number">
                  {commitment.number}
                </span>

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
        <p>
          I hope one day my actions will make you feel loved and safe.
        </p>
      </footer>
    </div>
  );
}
