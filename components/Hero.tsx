"use client";
import { useEffect, useRef, useState } from "react";
import { studio } from "./studio";
import { ArrowIcon } from "./ArrowIcon";
import { RepositoryBrowser, type Summary } from "./RepositoryBrowser";
export function Hero({ projects }: { projects: Summary[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const command = useRef<HTMLInputElement>(null);
  const [result, setResult] = useState<"profile" | "unknown" | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const stopped = useRef(false);
  const resume = useRef(() => {});
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d");
    if (!ctx) return;
    let render: ReturnType<typeof studio>,
      frame = 0,
      start = 0,
      dx = 0,
      disposed = false;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function draw(time: number) {
      frame = 0;
      if (!render || !ctx || stopped.current) return;
      if (!start) start = time;
      const progress = reduced.matches ? 0 : Math.min(1, scrollY / innerHeight);
      const depth = Math.min(
        1,
        scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight),
      );
      el.style.setProperty("--pan", reduced.matches ? "0" : String(Math.sin(depth * Math.PI)));
      if (reduced.matches || time - start >= 40 || scrollY >= innerHeight) {
        render(
          ctx,
          reduced.matches ? 0 : time / 1000,
          reduced.matches ? 0 : progress * (1.4 + 2.5 * Math.sin(depth * Math.PI)) + dx * 2,
        );
        start = time;
        if (!el.dataset.drawn) {
          el.dataset.drawn = "true";
          setReady(true);
        }
      }
      if (!reduced.matches && scrollY < innerHeight) queue();
    }
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) queue();
    });
    observer.observe(el);
    function queue() {
      if (!visible || stopped.current) return;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    resume.current = queue;
    function move(e: PointerEvent) {
      if (e.pointerType === "mouse" && scrollY < innerHeight) {
        dx = (e.clientX / innerWidth - 0.5) * 0.4;
        queue();
      }
    }
    const room = new Image();
    room.src = "/images/studio-wide.png";
    room
      .decode()
      .then(() => {
        if (!disposed) {
          render = studio(room);
          queue();
        }
      })
      .catch(() => {});
    reduced.addEventListener("change", queue);
    window.addEventListener("scroll", queue);
    window.addEventListener("pointermove", move);
    return () => {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", queue);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <>
      <div className="panorama">
        <figure>
          <canvas
            ref={canvas}
            width="1672"
            height="941"
            role="img"
            aria-label="Hüseyin Tunay Çelik writing code at a desk in a warmly lit studio with an open balcony and three plush mascots on the sofa"
            style={{ opacity: ready ? 1 : 0 }}
          />
          {!ready && <img src="/images/studio-wide.png" alt="" />}
        </figure>
      </div>
      <section className="opening">
        <div className="intro">
          <div>
            <h1>
              <span>Hüseyin</span> <span>Tunay Çelik</span>
            </h1>
            <div className="intro-actions">
              <p>
                Cloud security &amp; DevSecOps
                <br />
                <span>Wrocław, Poland</span>
              </p>
              <div className="paths">
                <a href="#work">
                  Projects <ArrowIcon direction="down" />
                </a>
                <a href="#contributions">Open source</a>
                <button
                  className="inspect"
                  aria-haspopup="dialog"
                  onClick={() => {
                    dialog.current?.showModal();
                    command.current?.focus();
                  }}
                >
                  Open terminal <ArrowIcon />
                </button>
              </div>
            </div>
          </div>

          {ready && (
            <button
              className="studio-toggle"
              aria-label={paused ? "Play scene" : "Pause scene"}
              onClick={() => {
                stopped.current = !paused;
                setPaused(!paused);
                if (paused) resume.current();
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                aria-hidden="true"
                fill="currentColor"
              >
                <path d={paused ? "M4 2L14 8L4 14Z" : "M3 2H6V14H3ZM10 2H13V14H10Z"} />
              </svg>
            </button>
          )}
        </div>
      </section>
      <dialog
        className={result === "profile" ? "session browsing" : "session"}
        ref={dialog}
        aria-label={result === "profile" ? "Portfolio projects" : "Portfolio terminal"}
        onClose={() => {
          setResult(null);
          if (command.current) command.current.value = "";
        }}
      >
        {result === "profile" ? (
          <RepositoryBrowser
            projects={projects}
            back={() => setResult(null)}
            close={() => dialog.current?.close()}
          />
        ) : (
          <>
            <div className="session-bar">
              tunay@studio ~/portfolio
              <button onClick={() => dialog.current?.close()}>Close</button>
            </div>
            <p id="command-hint">
              Type <strong>opengithub</strong> to explore my projects.
            </p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const field = command.current!;
                if (field.value.trim().toLowerCase() !== "opengithub") {
                  setResult("unknown");
                  field.select();
                  return;
                }
                field.value = "";
                setResult("profile");
              }}
            >
              <span aria-hidden="true">$</span>
              <input
                ref={command}
                autoFocus
                aria-label="Command"
                aria-describedby="command-hint"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="go"
                maxLength={64}
              />
              <button type="submit">Run</button>
            </form>
            <div role="status">{result === "unknown" && "Unknown command. Try opengithub."}</div>
          </>
        )}
      </dialog>
    </>
  );
}
