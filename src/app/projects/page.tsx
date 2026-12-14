import { projectsListSchema } from '@/shared/api/types/projects';
import ProjectList from '@/features/widgets/project-list';
import { Metadata } from 'next';
import readJsonFile from '@/shared/utils/functions/read-json-file';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Projects by Emilia Sonder built with Next.js, React, and TypeScript — performance-focused and structured with a custom Component-Focused Architecture, explained in an article.',
};

const Page = async () => {
  const projects = projectsListSchema.parse(
    await readJsonFile('data/projects.json'),
  );

  if (!projects.length) {
    return <p>Could not find projects</p>;
  }

  return <ProjectList projects={projects} />;
};

export default Page;
