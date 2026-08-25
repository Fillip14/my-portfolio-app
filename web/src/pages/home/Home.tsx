import { ContactLinks } from './ContactLinks';
import { Description } from './Description';
import { Projects } from './Projects';
import { Timeline } from './Timeline';

export const Home = () => {
  return (
    <div className="pt-18 md:pt-33 flex flex-col gap-2">
      <Description />
      <div className="mx-4 grid grid-cols-1 md:grid-cols-2 gap-2">
        <Timeline />
        <Projects />
      </div>
      <ContactLinks />
    </div>
  );
};
