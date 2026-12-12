import { Grid } from '@chakra-ui/react';
import { projects } from '../../data/portfolio';
import Project from '../Project';
import TimelineCard from '../TimelineCard';

const featuredCount = 3;

function SectionProject({ archive = false }: { archive?: boolean }) {
  if (archive) {
    return (
      <>
        {projects.slice(featuredCount).map(({ name, year, description, href }) => (
          <TimelineCard
            key={name}
            caption={year}
            title={name}
            subtitle={description}
            href={href}
            label={href.startsWith('https://github.com/') ? 'Source code' : 'View project'}
          />
        ))}
      </>
    );
  }

  return (
    <Grid templateColumns={{ base: '1fr', md: 'repeat(2, minmax(0, 1fr))' }} gap="8">
      {projects.slice(0, featuredCount).map((project, index) => (
        <Project key={project.name} {...project} featured={index === 0} />
      ))}
    </Grid>
  );
}

export default SectionProject;
