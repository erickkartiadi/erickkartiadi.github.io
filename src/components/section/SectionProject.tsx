import { Flex, SimpleGrid } from '@chakra-ui/react';
import { projects } from '../../data/portfolio';
import Project from '../Project';

function SectionProject() {
  return (
    <Flex flex={1} pt="6">
      <SimpleGrid columns={{ base: 1, md: 2 }} width="100%" spacing="8">
        {projects.map((project) => (
          <Project
            key={project.name}
            href={project.href}
            src={project.src}
            alt={project.alt}
            description={project.description}
            name={project.name}
            year={project.year}
            brands={project.brands}
          />
        ))}
      </SimpleGrid>
    </Flex>
  );
}

export default SectionProject;
