import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getDoc, listDocs } from "@/lib/content";

export const generateStaticParams = () => listDocs("case-studies").map((slug) => ({ slug }));

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { content } = getDoc("case-studies", slug);
  return (
    <main className="wrap doc">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </main>
  );
}
