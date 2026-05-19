import Head from 'next/head';
import Image from 'next/image';

export default function Home() {
  return (
    <div>
      <Head>
        <title>Arapzz — Web3 Enthusiast</title>
        <link rel="icon" href="/images/icon.png" />
      </Head>

      <nav>
        <div className="nav-logo">
          <a href="#">
            <Image src="/images/logo.png" alt="Arapzz Logo" width={120} height={48} priority />
          </a>
        </div>
        <ul className="nav-links">
          <li className="link"><a href="#home">Home</a></li>
          <li id="link1" className="link"><a href="#features">Features</a></li>
          <li id="link3" className="link"><a href="#about">About</a></li>
        </ul>
        <a href="https://t.me/arapzz" target="_blank" rel="noopener noreferrer" className="btn">
          <i className="ri-telegram-line"></i> Telegram
        </a>
      </nav>

      <header id="home" className="container">
        <div className="content">
          <span className="eyebrow">
            <span className="dot"></span> Available for collaboration
          </span>
          <h1>Hi, I&apos;m <span>Arapzz</span><br />Web3 Enthusiast</h1>
          <p>
            21 y/o creator sharing the journey through crypto — Airdrops, Bounties,
            Testnets, and NFTs. I love trading and open-source projects.
          </p>
          <div className="hero-actions">
            <a href="#features" className="btn">
              Get Started <i className="ri-arrow-right-line"></i>
            </a>
            <a href="https://www.youtube.com/@arapzz" target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <i className="ri-play-circle-line"></i> Watch Tutorials
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <strong>50+</strong>
              <span>Tutorials</span>
            </div>
            <div className="stat">
              <strong>10K+</strong>
              <span>Community</span>
            </div>
            <div className="stat">
              <strong>3y+</strong>
              <span>Experience</span>
            </div>
          </div>
        </div>
        <div className="image">
          <Image src="/images/header.png" alt="Arapzz" width={500} height={500} priority />
        </div>
      </header>

      <section id="features" className="container">
        <h2 className="header">Find Me Everywhere</h2>
        <p className="sub-header">
          Connect with me on your favorite platform — fresh content, real alpha, and
          friendly tutorials drop every week.
        </p>
        <div className="features">
          <div className="card">
            <span><i className="ri-youtube-line"></i></span>
            <h4>YouTube</h4>
            <p>Testnet tutorials and walkthroughs on the &quot;arapzz.eth&quot; channel.</p>
            <a href="https://www.youtube.com/@arapzz" target="_blank" rel="noopener noreferrer">
              Join Now <i className="ri-arrow-right-line"></i>
            </a>
          </div>
          <div className="card">
            <span><i className="ri-github-line"></i></span>
            <h4>GitHub</h4>
            <p>Open-source experiments and scripts — feel free to fork or contribute.</p>
            <a href="https://github.com/arapzz" target="_blank" rel="noopener noreferrer">
              Visit Repo <i className="ri-arrow-right-line"></i>
            </a>
          </div>
          <div className="card">
            <span><i className="ri-twitter-x-line"></i></span>
            <h4>Twitter / X</h4>
            <p>Daily airdrop drops, thoughts, and quick alpha threads.</p>
            <a href="https://twitter.com/arapzz1" target="_blank" rel="noopener noreferrer">
              Follow <i className="ri-arrow-right-line"></i>
            </a>
          </div>
          <div className="card">
            <span><i className="ri-mail-line"></i></span>
            <h4>Email</h4>
            <p>Got a question or partnership idea? Reach out anytime.</p>
            <a href="mailto:arapzz.eth@gmail.com">
              Send Email <i className="ri-arrow-right-line"></i>
            </a>
          </div>
        </div>
      </section>

      <footer id="about" className="container">
        <div className="column">
          <div className="logo">
            <Image src="/images/logo.png" alt="Arapzz Logo" width={140} height={56} />
          </div>
          <p>
            Sharing the Web3 journey — airdrops, testnets, and open-source crypto
            tools made approachable for everyone.
          </p>
          <div className="socials">
            <a href="https://www.youtube.com/@arapzz" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <i className="ri-youtube-line"></i>
            </a>
            <a href="https://www.instagram.com/arapzz.eth" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="ri-instagram-line"></i>
            </a>
            <a href="https://twitter.com/arapzz1" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <i className="ri-twitter-x-line"></i>
            </a>
            <a href="https://t.me/arapzz" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
              <i className="ri-telegram-line"></i>
            </a>
          </div>
        </div>
        <div className="column">
          <h4>Company</h4>
          <a href="#">Business</a>
          <a href="#">Partnership</a>
          <a href="#">Network</a>
        </div>
        <div className="column">
          <h4>About Us</h4>
          <a href="#">Blogs</a>
          <a href="#">Channels</a>
          <a href="#">Sponsors</a>
        </div>
        <div className="column">
          <h4>Contact</h4>
          <a href="mailto:arapzz.eth@gmail.com">Contact Us</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms &amp; Conditions</a>
        </div>
      </footer>

      <div className="copyright">
        © {new Date().getFullYear()} Arapzz. All rights reserved.
      </div>

      <script src="/script.js" async></script>
    </div>
  );
}
