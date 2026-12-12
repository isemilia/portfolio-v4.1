import Title from '@/ui/elements/title';
import Text from '@/ui/elements/text';
import Highlight from '@/ui/elements/highlight';
import { timelineSchema } from '@/shared/api/types/work-experience';
import TimelineItem from '@/ui/components/timeline-item';
import safeFetch from '@/shared/utils/functions/safe-fetch/safe-fetch';
import AppCta from '@/features/widgets/app-cta';

export default async function Home() {
  const response = await safeFetch({
    url: `${process.env.API_URL}/api/work-experience`,
    schema: timelineSchema,
  });

  const renderTimeline = () => {
    if (response.status === 'error') {
      return <p>{response.message}</p>;
    }

    if (!response.data?.length) {
      return <p>Could not find data</p>;
    }

    return response.data.map((item) => (
      <TimelineItem
        key={item.date}
        title={item.title}
        description={item.description}
        date={item.date}
        chips={item.tags}
      />
    ));
  };

  return (
    <div>
      <Title component={'h2'} variant={'h2'}>
        Hey there!
      </Title>
      <Text component={'div'} className={'mt-[16px]'}>
        <p>
          I&apos;m a frontend developer with 5 years of commercial experience,
          mostly working with <Highlight>React</Highlight>,{' '}
          <Highlight>Next.js</Highlight>, and <Highlight>TypeScript</Highlight>.
        </p>
        <p>
          I&apos;ve worked on different kinds of applications, including
          real-estate marketplaces, CRM and HRM systems, and internal business
          tools. My work has involved building new features, integrating APIs,
          working with real-time updates, and developing reusable components.
        </p>
        <p>
          I&apos;ve also been involved in frontend architecture decisions, code
          reviews, and technical interviews. I&apos;m comfortable working on
          both new features and existing applications, from implementation to
          ongoing maintenance.
        </p>
      </Text>
      <AppCta className={'mt-[30px]'} />
      <Title component={'h2'} variant={'h2'} className={'!mt-10'}>
        Work experience
      </Title>
      <div className={'space-y-[30px] mt-4'}>{renderTimeline()}</div>
    </div>
  );
}
