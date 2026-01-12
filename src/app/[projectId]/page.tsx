import { getUser } from "@/actions";
import { getProject } from "@/actions/get-project";
import { MultiAgentMainContent } from "@/app/multi-agent-main-content";
import { redirect } from "next/navigation";

interface PageProps {
  params: Promise<{ projectId: string }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { projectId } = await params;
  const user = await getUser();

  if (!user) {
    redirect("/");
  }

  let project;
  try {
    project = await getProject(projectId);
  } catch (error) {
    // If project not found or user doesn't have access, redirect to home
    redirect("/");
  }

  return <MultiAgentMainContent user={user} project={project} />;
}
