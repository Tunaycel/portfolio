import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Study } from "@/components/Study";
import { catalog } from "@/lib/catalog";
import { ArrowIcon } from "@/components/ArrowIcon";
export const dynamicParams = false;
export function generateStaticParams() {
  return catalog.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function project({ params }: Props) {
  const { slug } = await params;
  return catalog.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await project(props);
  return { title: p.name, description: p.summary };
}
export default async function ProjectPage(props: Props) {
  const p = await project(props),
    next = catalog[(catalog.indexOf(p) + 1) % catalog.length];
  return (
    <>
      <Header />
      <main id="main" className="folio chapter">
        <Link href="/#work">
          <ArrowIcon direction="left" /> Projects
        </Link>
        <div className="spread">
          <div>
            <h1>{p.name}</h1>
            <p>{p.subtitle}</p>
            <dl>
              {[
                ["Role", p.role],
                ["Technology", p.stack.join(" · ")],
                ["Status", p.status],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {p.source && (
              <a href={p.source}>
                {p.sourceLabel ?? "Source"}
                <ArrowIcon />
              </a>
            )}
          </div>
          <Study name={p.name} diagram={p.diagram} />
        </div>
        {[
          { title: "The problem", body: p.problem },
          ...p.decisions,
          { title: "Outcome", body: p.outcome },
        ].map((d) => (
          <article key={d.title}>
            <h2>{d.title}</h2>
            <p>{d.body}</p>
          </article>
        ))}
        <Link className="following" href={"/work/" + next.slug}>
          Next · {next.name}
          <ArrowIcon />
        </Link>
      </main>
      <footer className="container footer">
        <Link href="/">Hüseyin Tunay Çelik</Link>
        <a href="mailto:h.tunay.celik@gmail.com">
          Contact
          <ArrowIcon />
        </a>
      </footer>
    </>
  );
}
