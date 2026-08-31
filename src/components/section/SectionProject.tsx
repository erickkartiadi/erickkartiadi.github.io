import { Grid } from '@chakra-ui/react';
import { projects } from '../../data/portfolio';
import Project from '../Project';

function SectionProject() {
  return (
    <Grid templateColumns={{ base: '1fr', md: 'repeat(2, minmax(0, 1fr))' }} gap="8">
        {projects.map((project, index) => (
          <Project
            key={project.name}
            featured={index === 0}
            href={project.href}
            src={project.src}
            alt={project.alt}
            description={project.description}
            name={project.name}
            year={project.year}
            brands={project.brands}
          />
        ))}
    </Grid>
  );
}

export default SectionProject;
