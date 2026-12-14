import { jobs, contributions } from "@/lib/career";
import { ArrowIcon } from "./ArrowIcon";
const marks: Record<string, string> = {
  "Chromium BiDi": "chromium",
  "Nordstjernen Sol": "sol",
  helmbulance: "git-hospital",
};
const studies: Record<string, { href: string; title: string }> = {
  Nest2Move: { href: "/work/pazarpilot", title: "PazarPilot" },
  Voxgig: { href: "/work/resend-voxgig-sdk", title: "Voxgig Resend SDK" },
};
export function About() {
  return (
    <>
      <section id="contributions" className="folio">
        <h2>Open source</h2>
        {contributions.map(([name, count, text, url]) => (
          <article key={name}>
            <div>
              <small>{count}</small>
              <h3>
                <a href={url}>
                  {marks[name] && (
                    <img src={"/images/" + marks[name] + ".png"} width={32} height={32} alt="" />
                  )}
                  {name}
                  <ArrowIcon />
                </a>
              </h3>
            </div>
            <p>{text}</p>
          </article>
        ))}
      </section>
      <section className="folio" id="about">
        <h2>Experience</h2>
        {jobs.map(([name, title, date, text, url, logo]) => (
          <article key={name}>
            <div>
              <small>{date}</small>
              <h3>
                {url ? (
                  <a href={url}>
                    <img
                      style={{
                        objectFit: "contain",
                        background: "white",
                        padding: 4,
                        borderRadius: 6,
                      }}
                      src={"/images/" + logo}
                      alt=""
                      width={name === "Nest2Move" ? 76 : 40}
                      height="40"
                    />
                    {name}
                    <ArrowIcon />
                  </a>
                ) : (
                  name
                )}
              </h3>
              <p>{title}</p>
            </div>
            <div>
              <p>{text}</p>
              {studies[name] && (
                <a className="text-link" href={studies[name].href}>
                  {studies[name].title} case study <ArrowIcon />
                </a>
              )}
            </div>
          </article>
        ))}
        <article>
          <div>
            <small>Education</small>
            <h3>WSB Merito University</h3>
            <p>B.Eng. Computer Science · Expected February 2027</p>
          </div>
          <a href="/certificates/oracle-oci-2025-foundations-associate.pdf">
            <img
              src="/images/certificates/oracle.webp"
              style={{ width: "100%" }}
              alt="Oracle Cloud Infrastructure 2025 Foundations Associate"
            />
          </a>
        </article>
      </section>
    </>
  );
}
