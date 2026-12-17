import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const projects = [
  ["coke", "Coke bottles"],
  ["beach", "Beach lettering"],
  ["sunset", "Sunset portrait"],
  ["car", "Driving scene"],
  ["portrait", "Illustrated portrait"],
  ["drawing", "Sketchbook"],
  ["neon-city", "Night city"],
  ["temple", "Temple"],
  ["walkway", "Geometric walkway"],
  ["meter", "Electricity meter"],
  ["dog", "Dog"],
  ["festival", "Festival"],
  ["dosa", "Food"],
  ["motorcycle", "Motorcycle"],
  ["cards", "Cards"],
  ["audience", "Audience"],
  ["prayer-flags", "Colorful room"],
];

export default function HomePage() {
  const stageRef = useRef(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const videos = [...(stageRef.current?.querySelectorAll("video") ?? [])];
    const syncPlayback = () => {
      for (const video of videos) {
        if (motionPreference.matches) {
          video.pause();
        } else {
          video.play().catch(() => {});
        }
      }
    };

    syncPlayback();
    motionPreference.addEventListener?.("change", syncPlayback);
    return () => motionPreference.removeEventListener?.("change", syncPlayback);
  }, []);

  return (
    <main className="viewport viewport--home">
      <section className="stage" aria-label="Portfolio landing page" ref={stageRef}>
        <div className="mosaic" role="img" aria-label="A collage of video work">
          {projects.map(([slug, description]) => (
            <div className={`tile tile--${slug}`} key={slug}>
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                poster={`/assets/posters/${slug}.png`}
                aria-hidden="true"
                tabIndex={-1}
              >
                <source src={`/assets/videos/${slug}.mp4`} type="video/mp4" />
              </video>
              <span className="sr-only">{description}</span>
            </div>
          ))}
        </div>

        <div className="intro">
          <h1 className="landing-title">
            <span>SNEAK</span>
            <span>PEAK</span>
            <span>INTO MY LENS</span>
          </h1>
          <nav className="primary-links" aria-label="Portfolio pages">
            <Link to="/selected-projects">Selected Projects <span aria-hidden="true">↗</span></Link>
            <Link to="/about">About me <span aria-hidden="true">↗</span></Link>
            <Link to="/contact">Contact me <span aria-hidden="true">↗</span></Link>
          </nav>
        </div>
      </section>
    </main>
  );
}
