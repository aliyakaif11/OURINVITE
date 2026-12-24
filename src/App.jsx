
import React, { useEffect, useState } from "react";

const commitments = [
  {
    number: "01",
    title: "I'll listen more",
    text: "I'll listen to your feelings patiently instead of reacting in anger.",
  },
  {
    number: "02",
    title: "I'll communicate calmly",
    text: "Even when things get difficult, I'll choose understanding over anger.",
  },
  {
    number: "03",
    title: "I'll value your feelings",
    text: "Your emotions matter to me, and I'll show that through my actions.",
  },
];

const frontMessages = [
  {
    icon: "🥺",
    title: "Please forgive me, bae",
    text: "I'm truly sorry, Aliya. I never wanted to hurt your heart.",
    color: "#f9e2e5",
  },
  {
    icon: "💌",
    title: "A little message for you",
    text: "There are so many things I wish I could say to you.",
    color: "#f3e7d9",
  },
  {
    icon: "🧸",
    title: "One more chance?",
    text: "If your heart allows it, I'd love to make things better.",
    color: "#f7e4e8",
  },
  {
    icon: "🔓",
    title: "Please unblock me, bae",
    text: "I miss talking to you. Only if you're comfortable, I'd love to hear from you.",
    color: "#eee2d8",
  },
];

function getBirthdayCountdown() {
  const birthday = new Date(2026, 11, 28, 0, 0, 0).getTime();
  const now = Date.now();
  const difference = Math.max(0, birthday - now);

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    passed: now >= birthday,
  };
}

function BirthdayCountdown() {
  const [time, setTime] = useState(getBirthdayCountdown());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getBirthdayCountdown());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="birthday-card">
      <div className="birthday-icon">🎂</div>
      <p className="eyebrow">A SPECIAL DAY FOR MY FAVOURITE PERSON</p>
      <h2>Aliya's Birthday Surprise! 💗</h2>
      <p className="birthday-date">28 December 2026</p>

      {time.passed ? (
        <div className="birthday-message">
          HAPPY BIRTHDAY, ALIYA! 🎉💗
        </div>
      ) : (
        <div className="countdown">
          {[
            ["Days", time.days],
            ["Hours", time.hours],
            ["Minutes", time.minutes],
            ["Seconds", time.seconds],
          ].map(([label, value]) => (
            <div className="countdown-box" key={label}>
              <strong>{String(value).padStart(2, "0")}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="birthday-note">
        <h3>One promise from me to you 💌</h3>
        <p>
          I'll make your birthday special, bae. I want to make you smile,
          make beautiful memories with you, and give you a day full of
          happiness. Anything you wish for, Aliya, tell me. I'll do my
          best to make it happen. You deserve to feel special. ❤️
        </p>
        <span>With love, Kaif ♡</span>
      </div>
    </div>
  );
}

function HeartGame() {
  const [hearts, setHearts] = useState(0);
  const [showSurprise, setShowSurprise] = useState(false);

  const collectHeart = () => {
    if (hearts >= 5) return;

    const next = hearts + 1;
    setHearts(next);

    if (next === 5) {
      setShowSurprise(true);
    }
  };

  return (
    <div className="game-card">
      <div className="game-icon">💗</div>
      <h2>A tiny game for you</h2>
      <p>Can you collect five little hearts from me?</p>

      <div className="heart-progress">
        {[1, 2, 3, 4, 5].map((number) => (
          <span
            key={number}
            className={hearts >= number ? "heart-filled" : ""}
          >
            {hearts >= number ? "💖" : "♡"}
          </span>
        ))}
      </div>

      {!showSurprise ? (
        <button className="game-button" onClick={collectHeart}>
          Collect a heart 💕 ({hearts}/5)
        </button>
      ) : (
        <div className="game-surprise">
          <h3>You collected all five! 🥹</h3>
          <p>
            If I could send you five things right now, they'd be five hugs,
            five smiles, and five sincere apologies. I'm sorry, Aliya.
            You mean so much to me. 💗
          </p>
        </div>
      )}
    </div>
  );
}

function WelcomeScreen({ onOpen }) {
  return (
    <main className="welcome-screen">
      <div className="welcome-decoration decoration-one">♡</div>
      <div className="welcome-decoration decoration-two">✿</div>

      <div className="welcome-content">
        <p className="eyebrow">A LITTLE SOMETHING FROM KAIF</p>
        <h1>
          Hey, my <span>Aliya</span> 🥺
        </h1>
        <p className="welcome-subtitle">
          I made this little corner of the internet just for you.
          Please read it whenever you feel ready. 💗
        </p>

        <div className="front-grid">
          {frontMessages.map((item, index) => (
            <div
              className="front-card"
              style={{ background: item.color }}
              key={index}
            >
              <div className="front-card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        <BirthdayCountdown />

        <HeartGame />

        <button className="open-letter-button" onClick={onOpen}>
          Open my little letter 💌
        </button>

        <p className="gentle-note">
          No pressure to reply, Aliya. Take all the time you need. ♡
        </p>
      </div>
    </main>
  );
}

function SorryRain() {
  const words = ["I'm sorry", "Forgive me", "Aliya ♡", "I care", "🥺", "💗"];

  return (
    <div className="sorry-rain" aria-hidden="true">
      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={index}
          style={{
            left: `${(index * 17) % 100}%`,
            animationDelay: `${(index % 7) * 0.8}s`,
            animationDuration: `${9 + (index % 5)}s`,
          }}
        >
          {words[index % words.length]}
        </span>
      ))}
    </div>
  );
}

function RevealLetter({ children }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`reveal-letter ${visible ? "visible" : ""}`}>
      {children}
    </div>
  );
}

function App() {
  const [opened, setOpened] = useState(false);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #fff9f5;
          color: #49363b;
          font-family: 'DM Sans', sans-serif;
        }

        button {
          font: inherit;
        }

        .welcome-screen {
          min-height: 100vh;
          padding: 55px 20px;
          background:
            radial-gradient(circle at 10% 10%, #f9e2e8 0, transparent 30%),
            radial-gradient(circle at 90% 80%, #f1dfcf 0, transparent 30%),
            #fff9f5;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          overflow: hidden;
        }

        .welcome-content {
          width: 100%;
          max-width: 760px;
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .eyebrow {
          color: #ae777e;
          font-size: 11px;
          letter-spacing: 3px;
          font-weight: 700;
        }

        .welcome-content h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(42px, 8vw, 68px);
          margin: 12px 0;
          color: #573b42;
        }

        .welcome-content h1 span {
          color: #c77f91;
          font-style: italic;
        }

        .welcome-subtitle {
          max-width: 480px;
          margin: 0 auto 32px;
          color: #806c6d;
          line-height: 1.8;
          font-size: 15px;
        }

        .front-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
          text-align: left;
          margin-bottom: 22px;
        }

        .front-card {
          border: 1px solid rgba(145, 104, 104, 0.12);
          border-radius: 20px;
          padding: 22px;
          min-height: 170px;
          box-shadow: 0 8px 24px rgba(100, 66, 66, 0.05);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .front-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(100, 66, 66, 0.1);
        }

        .front-card-icon {
          font-size: 27px;
          margin-bottom: 10px;
        }

        .front-card h3 {
          font-family: 'Playfair Display', serif;
          font-size: 19px;
          margin: 0 0 8px;
          color: #674750;
        }

        .front-card p {
          font-size: 13px;
          line-height: 1.7;
          margin: 0;
          color: #816b6d;
        }

        .birthday-card {
          background: linear-gradient(145deg, #f8e5e8, #f4e9dc);
          padding: 28px 20px;
          border: 1px solid #ead3d2;
          border-radius: 24px;
          margin: 20px 0;
          box-shadow: 0 10px 30px rgba(130, 85, 90, 0.07);
        }

        .birthday-icon {
          font-size: 38px;
        }

        .birthday-card h2,
        .game-card h2 {
          font-family: 'Playfair Display', serif;
          color: #704b54;
          font-size: 26px;
          margin: 8px 0;
        }

        .birthday-date {
          color: #a56e7b;
          font-weight: 700;
          letter-spacing: 1px;
          margin-bottom: 20px;
        }

        .countdown {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 9px;
          max-width: 440px;
          margin: 0 auto 22px;
        }

        .countdown-box {
          background: rgba(255, 255, 255, 0.75);
          border: 1px solid #edd8d8;
          border-radius: 14px;
          padding: 13px 5px;
        }

        .countdown-box strong {
          display: block;
          color: #a65f75;
          font-size: 26px;
          font-family: 'Playfair Display', serif;
        }

        .countdown-box span {
          display: block;
          color: #94767a;
          font-size: 10px;
          margin-top: 4px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .birthday-note {
          max-width: 520px;
          margin: 0 auto;
          background: rgba(255,255,255,0.55);
          border-radius: 17px;
          padding: 18px;
        }

        .birthday-note h3 {
          color: #855560;
          font-family: 'Playfair Display', serif;
          margin: 0 0 9px;
        }

        .birthday-note p {
          color: #806b6b;
          font-size: 13px;
          line-height: 1.8;
          margin: 0 0 12px;
        }

        .birthday-note span {
          color: #a56e7b;
          font-family: 'Playfair Display', serif;
          font-style: italic;
        }

        .birthday-message {
          font-family: 'Playfair Display', serif;
          font-size: 24px;
          color: #a65f75;
          margin: 20px;
        }

        .game-card {
          padding: 25px 20px;
          border: 1px solid #eadbd3;
          background: #fffdf9;
          border-radius: 22px;
          margin: 20px 0;
        }

        .game-icon {
          font-size: 32px;
        }

        .game-card > p {
          color: #887477;
          font-size: 13px;
        }

        .heart-progress {
          display: flex;
          justify-content: center;
          gap: 12px;
          font-size: 27px;
          margin: 18px 0;
          color: #d4a9b1;
        }

        .heart-filled {
          animation: heartPop 0.35s ease;
        }

        @keyframes heartPop {
          50% { transform: scale(1.5); }
        }

        .game-button,
        .open-letter-button {
          border: none;
          background: #c78394;
          color: white;
          border-radius: 30px;
          padding: 14px 25px;
          cursor: pointer;
          box-shadow: 0 7px 18px rgba(167, 102, 122, 0.2);
          transition: transform 0.2s ease, background 0.2s ease;
        }

        .game-button:hover,
        .open-letter-button:hover {
          transform: translateY(-2px);
          background: #ae6e80;
        }

        .game-surprise {
          max-width: 480px;
          margin: 15px auto 0;
          background: #f9e9ec;
          padding: 15px;
          border-radius: 15px;
          color: #805c65;
          line-height: 1.8;
          font-size: 13px;
        }

        .game-surprise h3 {
          font-family: 'Playfair Display', serif;
          color: #a45f73;
        }

        .open-letter-button {
          margin-top: 12px;
          padding: 16px 34px;
          font-size: 15px;
        }

        .gentle-note {
          font-size: 11px;
          color: #a28b8a;
          margin-top: 20px;
        }

        .welcome-decoration {
          position: absolute;
          color: rgba(194, 129, 145, 0.18);
          font-size: 100px;
        }

        .decoration-one {
          top: 5%;
          left: 5%;
        }

        .decoration-two {
          bottom: 5%;
          right: 5%;
        }

        .letter-page {
          min-height: 100vh;
          background: #fff9f5;
          padding: 70px 20px;
          position: relative;
          overflow: hidden;
        }

        .letter-container {
          max-width: 760px;
          margin: auto;
          position: relative;
          z-index: 1;
        }

        .letter-heading {
          text-align: center;
          margin-bottom: 35px;
        }

        .letter-heading h1 {
          font-family: 'Playfair Display', serif;
          color: #704b54;
          font-size: clamp(36px, 7vw, 55px);
          margin: 10px 0;
        }

        .letter-paper {
          background: #fffdf9;
          border: 1px solid #eadbd3;
          border-radius: 22px;
          padding: clamp(24px, 5vw, 48px);
          box-shadow: 0 12px 35px rgba(100, 66, 66, 0.07);
        }

        .letter-paper p {
          font-size: 15px;
          line-height: 2;
          color: #705d5d;
          margin: 0 0 18px;
        }

        .letter-paper .letter-signature {
          font-family: 'Playfair Display', serif;
          color: #b06f81;
          font-size: 22px;
          font-style: italic;
          margin-top: 25px;
        }

        .promise-section {
          margin-top: 55px;
        }

        .promise-section h2 {
          text-align: center;
          font-family: 'Playfair Display', serif;
          font-size: 32px;
          color: #704b54;
          margin-bottom: 24px;
        }

        .promise-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 13px;
        }

        .promise-card {
          background: #f5e9e4;
          border-radius: 17px;
          padding: 20px;
          border: 1px solid #eadbd3;
        }

        .promise-number {
          color: #bd8190;
          font-size: 12px;
          font-weight: 700;
        }

        .promise-card h3 {
          font-family: 'Playfair Display', serif;
          color: #704b54;
          font-size: 18px;
        }

        .promise-card p {
          font-size: 12px;
          line-height: 1.8;
          color: #806c6d;
        }

        .letter-footer {
          text-align: center;
          margin-top: 55px;
          color: #967a7d;
          font-size: 13px;
          line-height: 1.9;
        }

        .letter-footer strong {
          display: block;
          font-family: 'Playfair Display', serif;
          color: #b06f81;
          font-size: 24px;
        }

        .back-button {
          display: block;
          margin: 35px auto 0;
          border: 1px solid #d9b7bb;
          background: transparent;
          color: #a16c78;
          padding: 11px 22px;
          border-radius: 25px;
          cursor: pointer;
        }

        .sorry-rain {
          position: fixed;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 0;
        }

        .sorry-rain span {
          position: absolute;
          top: -40px;
          color: rgba(190, 125, 143, 0.24);
          font-size: 13px;
          animation: fall linear infinite;
        }

        @keyframes fall {
          to {
            transform: translateY(110vh) rotate(20deg);
          }
        }

        .reveal-letter {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .reveal-letter.visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 600px) {
          .welcome-screen {
            padding: 42px 15px;
          }

          .front-grid {
            gap: 10px;
          }

          .front-card {
            padding: 16px;
            min-height: 175px;
          }

          .front-card h3 {
            font-size: 16px;
          }

          .front-card p {
            font-size: 12px;
          }

          .countdown {
            gap: 6px;
          }

          .countdown-box strong {
            font-size: 21px;
          }

          .countdown-box span {
            font-size: 9px;
          }

          .letter-page {
            padding: 45px 14px;
          }

          .promise-grid {
            grid-template-columns: 1fr;
          }

          .promise-card {
            padding: 18px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {!opened ? (
        <WelcomeScreen onOpen={() => setOpened(true)} />
      ) : (
        <main className="letter-page">
          <SorryRain />

          <div className="letter-container">
            <div className="letter-heading">
              <p className="eyebrow">FROM MY HEART TO YOURS</p>
              <h1>I'm Sorry, Aliya ♡</h1>
              <p>A little letter I wanted you to read.</p>
            </div>

            <RevealLetter>
              <article className="letter-paper">
                <p>My dearest Aliya,</p>

                <p>
                  First of all, I'm truly sorry for my attitude, my anger,
                  and the way I reacted. I know that saying "Haan, go jaao"
                  when I was upset hurt you, and not picking up your calls
                  made everything worse. I should have handled things with
                  more patience and care.
                </p>

                <p>
                  I never wanted you to feel unwanted or unimportant.
                  You matter to me, and I should have shown that through
                  my actions instead of letting my anger speak for me.
                </p>

                <p>
                  Sometimes things between us have hurt both of us.
                  There have been moments when words about breaking up,
                  and things said about me and my family, hurt me too.
                  But I'm not writing this to count mistakes or blame you.
                  I know we both have feelings, and I want us to understand
                  each other better instead of hurting each other more.
                </p>

                <p>
                  When your past or your ex came into our conversations,
                  I felt jealous and insecure. Hearing comparisons about
                  his love or care hurt me, but that doesn't give me the
                  right to react with anger. I want to learn to stay calm
                  and talk to you honestly, even when something makes me
                  uncomfortable.
                </p>

                <p>
                  I'm sorry for the times I made you feel that your calls
                  or feelings didn't matter. I should have listened.
                  I should have communicated. I should have been gentler
                  with the person I love.
                </p>

                <p>
                  I miss our conversations, our memories, our silly moments,
                  and the little things that make us us. I would love to
                  make better memories together, but I also respect your
                  space and your feelings. You don't have to reply before
                  you're ready.
                </p>

                <p>
                  I can't promise that I'll never make a mistake again,
                  but I can promise to keep working on my anger, listen
                  better, and treat your feelings with more care.
                  I want my actions to show you that I'm serious.
                </p>

                <p>
                  Please forgive me if and when your heart is ready.
                  I don't want a perfect relationship; I want one where
                  we can both feel heard, respected, and loved.
                </p>

                <p>
                  And one more thing, your birthday is coming! I really
                  want to make 28 December special for you. I want to see
                  you smile and create a beautiful memory. You deserve
                  happiness, Aliya. 💗
                </p>

                <p>
                  I'm truly, deeply sorry, Aliya. I love you, and I hope
                  one day my actions will make you feel as loved and
                  valued as you deserve.
                </p>

                <p className="letter-signature">
                  Always yours,
                  <br />
                  Kaif ♡
                </p>
              </article>
            </RevealLetter>

            <section className="promise-section">
              <h2>My promises to you 💗</h2>

              <div className="promise-grid">
                {commitments.map((item) => (
                  <div className="promise-card" key={item.number}>
                    <span className="promise-number">{item.number}</span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <footer className="letter-footer">
              <strong>Always yours, Kaif ♡</strong>
              I hope one day my actions will make you feel loved and safe.
              <br />
              Made with love, just for you. 💌
            </footer>

            <button
              className="back-button"
              onClick={() => {
                setOpened(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              Back to the first page ♡
            </button>
          </div>
        </main>
      )}
    </>
  );
}

export default App;
