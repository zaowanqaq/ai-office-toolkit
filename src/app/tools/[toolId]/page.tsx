import { notFound } from "next/navigation";

import { ToolRunner } from "@/components/ToolRunner";
import { getTool, tools } from "@/lib/tools";

type ToolPageProps = {
  params: Promise<{
    toolId: string;
  }>;
};

export function generateStaticParams() {
  return tools.map((tool) => ({ toolId: tool.id }));
}

export async function generateMetadata({ params }: ToolPageProps) {
  const { toolId } = await params;
  const tool = getTool(toolId);
  return {
    title: tool ? `${tool.title} | AI办公急救工具箱` : "工具不存在"
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { toolId } = await params;
  const tool = getTool(toolId);

  if (!tool) notFound();

  return <ToolRunner tool={tool} />;
}
