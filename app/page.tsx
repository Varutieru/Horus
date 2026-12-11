import Image from "next/image";
import { Cursor } from "./components/Cursor";
import { ForumPanel } from "./components/ForumPanel";
import { Hero } from "./components/Hero";
import { ScanPanel } from "./components/ScanPanel";
import { SmoothScroll } from "./components/SmoothScroll";
import { StartCtas } from "./components/StartCtas";
import { Statement } from "./components/Statement";
import { Workflow } from "./components/Workflow";
import { Wordmark } from "./components/Wordmark";

function Corner() {
  return (
    <div className="slide__corner" aria-hidden="true">
      <Image src="/brand/horus-mark.svg" alt="" width={382} height={382} unoptimized />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <SmoothScroll />

      <nav className="nav" aria-label="Main">
        <div className="nav__links">
          <a className="nav__link" href="#workflow">
            Docs
          </a>
          <a className="nav__link" href="https://github.com/Varutieru/Horus">
            GitHub
          </a>
        </div>
        <a className="nav__logo" href="#top" aria-label="Horus, back to top">
          <Image src="/brand/horus-mark.svg" alt="" width={382} height={382} unoptimized priority />
        </a>
        <div className="nav__end">
          <a className="nav__cta" href="#start">
            Get started
          </a>
        </div>
      </nav>

      <main id="top">
        <div className="sky">
          <Hero />
          <Statement />
        </div>

        <section className="features" id="features" aria-labelledby="features-title">
          <h2 id="features-title" className="sr-only">
            Our features
          </h2>
          <div className="features__grid">
            <article className="feat">
              <div className="feat__copy">
                <p>
                  <em>Real time</em> content scanning in any webpage that you approve and spontaneous
                  report system
                </p>
                <span className="feat__no" aria-hidden="true">
                  01
                </span>
              </div>
              <ScanPanel />
            </article>
            <article className="feat">
              <div className="feat__copy">
                <p>
                  <em>Community</em> forum to discuss about specific AI-generated content issue
                  worldwide
                </p>
                <span className="feat__no" aria-hidden="true">
                  02
                </span>
              </div>
              <ForumPanel />
            </article>
          </div>
          <p className="features__label">Our features</p>
          <ul className="features__more">
            <li>Personal and community dashboard</li>
            <li>Cross-validation and vote</li>
            <li>Global community discussion</li>
          </ul>
        </section>

        <section className="slide" id="problem" aria-labelledby="problem-title">
          <h2 id="problem-title" className="slide__title problem__title">
            <span className="t-white">Gen-AI is</span>
            <span className="t-ember">out of</span>
            <span className="t-ember line2">control</span>
          </h2>
          <div className="problem__foot caps">
            <p>
              Creative work theft, misused deepfake, zero-accountability, misinformation, fraudulent
              products, data leakage
            </p>
            <p className="problem__quote">
              &ldquo;Generative AI is an <span className="ember-text">engineering disaster</span>
              &rdquo;
              <br />- The Atlantic
            </p>
          </div>
          <Corner />
        </section>

        <section className="slide" id="fight" aria-labelledby="fight-title">
          <div className="fight">
            <h2 id="fight-title" className="fight__stack">
              <span className="t-white">Fight</span>
              <span className="t-ember">Fire</span>
              <span className="t-white">With</span>
              <span className="t-ember">Fire</span>
            </h2>
            <div className="fight__side">
              <p className="caps">
                Uncover <span className="ember-text">AI-generated</span> content with integrated
                cutting-edge <span className="ember-text">detection</span> you can trust,
              </p>
              <Wordmark className="fight__wm" />
              <ul className="fight__list caps">
                <li>Convenient</li>
                <li>Robust</li>
                <li>Trustworthy</li>
                <li>Helpful</li>
                <li>Secure</li>
              </ul>
            </div>
          </div>
          <Corner />
        </section>

        <section className="slide slide--flow" id="workflow" aria-labelledby="workflow-title">
          <h2 id="workflow-title" className="slide__title">
            <span>
              <span className="t-white">Work</span>
              <span className="t-ember">flow</span>
            </span>
          </h2>
          <Workflow />
          <Corner />
        </section>

        <section className="slide" id="different" aria-labelledby="different-title">
          <h2 id="different-title" className="slide__title">
            <span className="t-white">
              What makes <span className="t-ember">us</span>
            </span>
            <span className="t-ember">different?</span>
          </h2>
          <div className="diff">
            <div>
              <h3>Unified multimodal verification</h3>
              <p>
                Unlike single-purpose detection tools, Horus integrates image, video and audio
                analysis in one verification platform.
              </p>
            </div>
            <div>
              <h3>Cross-validation system</h3>
              <p>
                Horus compares the outputs of several specialized detection models for a fuller
                assessment than any single prediction.
              </p>
            </div>
            <div>
              <h3>Community-based verification</h3>
              <p>
                Community reporting and discussion encourage collective awareness and responsible
                digital engagement.
              </p>
            </div>
          </div>
          <Corner />
        </section>

        <section className="slide" id="start" aria-labelledby="start-title">
          <h2 id="start-title" className="slide__title">
            <span className="t-white">Start</span>
            <span className="t-ember">detecting</span>
          </h2>
          <div className="start">
            <div>
              <h3>Desktop</h3>
              <p>
                Install and connect the Horus plugin to your browser, sign in, customize your plan
                and session, then activate Horus while you browse any platform.
              </p>
            </div>
            <div>
              <h3>Mobile</h3>
              <p>
                Install Horus from your app store, sign up, customize your plan and choose which
                apps and platforms connect to your Horus session.
              </p>
            </div>
          </div>
          <StartCtas />
          <Corner />
        </section>
      </main>

      <footer className="foot">
        <Wordmark className="foot__word" />
        <div className="foot__row">
          <span>Humaniora Digital</span>
          <nav aria-label="Footer">
            <a href="#workflow">Docs</a>
            <a href="https://github.com/Varutieru/Horus">GitHub</a>
            <a href="#start">Get started</a>
          </nav>
          <span>Don&rsquo;t guess. Detect.</span>
        </div>
      </footer>
    </>
  );
}
