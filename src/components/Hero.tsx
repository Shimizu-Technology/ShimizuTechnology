import { ArrowRight } from "lucide-react";
import { Fragment } from "react";
import { portfolioCounts } from "../data";

export default function Hero() {
  return (
    <>
      <section className="motion-hero" id="top">
        <div className="motion-grid" aria-hidden="true" />
        <div className="motion-grid-spot" aria-hidden="true" />
        <div className="site-container">
          <p className="font-mono-label section-label">
            Guam-built software studio
          </p>
          <h1>
            {"Technology built for how your business"
              .split(" ")
              .map((word, i) => (
                <Fragment key={i}>
                  <span className="motion-word">
                    <span style={{ animationDelay: `${i * 30}ms` }}>
                      {word}
                    </span>
                  </span>{" "}
                </Fragment>
              ))}
            <span className="motion-accent motion-word">
              <span style={{ animationDelay: "210ms" }}>actually works.</span>
            </span>
          </h1>
          <div className="motion-hero-row">
            <p>
              Improve your online presence and make everyday work easier through
              websites, software, and automation. We start with your needs, then
              improve the tools you have or build something new.
            </p>
            <div>
              <div className="flex flex-wrap gap-3">
                <a href="#contact" className="button-primary">
                  Start a conversation{" "}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href="#projects" className="button-secondary">
                  See the work
                </a>
              </div>
              <p className="mt-4 text-sm text-slate-600">
                A 20–30-minute call or meeting to explore where we can help.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="motion-stats" aria-label="Portfolio at a glance">
        <div className="site-container">
          {[
            [portfolioCounts.total, "Products & platforms built"],
            [4, "AI systems live"],
            [portfolioCounts.appStoreLaunches, "App Store launches"],
          ].map(([n, label]) => (
            <div key={label}>
              <strong>{n}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
