import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getDoc, listDocs } from "@/lib/content";
import Shot from "@/components/Shot";

export const generateStaticParams = () => listDocs("case-studies").map((slug) => ({ slug }));

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { content } = getDoc("case-studies", slug);
  return (
    <main className="wrap doc">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          img: Shot,
          p: ({ children }) => {
            const kids = React.Children.toArray(children).filter((c) => !(typeof c === "string" && !c.trim()));
            const onlyShots = kids.length > 0 && kids.every((c) => React.isValidElement(c) && c.type === Shot);
            const wide = onlyShots && kids.some((c) => String((c as React.ReactElement<{ src?: string }>).props.src ?? "").includes("bottom-navigation"));
            return onlyShots ? <div className={wide ? "shots wide" : "shots"}>{kids}</div> : <p>{children}</p>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </main>
  );
}
