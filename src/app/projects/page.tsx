import { projectsListSchema } from '@/shared/api/types/projects';
import ProjectList from '@/features/widgets/project-list';
import { Metadata } from 'next';
import safeFetch from '@/shared/utils/functions/safe-fetch/safe-fetch';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Projects by Emilia Sonder built with Next.js, React, and TypeScript — performance-focused and structured with a custom Component-Focused Architecture, explained in an article.',
};

const Page = async () => {
  const response = await safeFetch({
    url: `${process.env.API_URL}/api/projects`,
    schema: projectsListSchema,
  });

  console.log(response);
  console.log(response.status);
  console.log(response.data);

  if (response.status === 'error') {
    return <p>{response.message}</p>;
  }

  if (!response.data?.length) {
    return <p>Could not find projects</p>;
  }

  return <ProjectList projects={response.data} />;
};

export default Page;
