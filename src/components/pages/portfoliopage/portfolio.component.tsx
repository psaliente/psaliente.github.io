import HeaderComponent from '../../header.component';
import FooterComponent from '../../footer.component';
import { useProjectsService } from '../../../services';
import ProgLangs from './proglangs.component';
import ProgLibraries from './proglibs.component';
import ProgTools from './progtools.component';
import ProjectList from './projectList.component';
import { NightModeToggle } from '../../buttons';
import useGTag from '../../../hooks/useGTag.hook';
import usePageTitle from '../../../hooks/usePageTitle.hook';
import { birBadge } from '../../../assets/images';
import { Section } from '../../containers';

function PortfolioPage() {
  const { getProjects } = useProjectsService();

  useGTag();
  usePageTitle('Peter John Saliente');

  return (
    <div className="bg-gray-100 dark:bg-gray-900 transition delay-300 duration-500 min-h-screen flex flex-col">
      <HeaderComponent />
      <NightModeToggle />
      <ProjectList projects={getProjects()} />
      <ProgLangs />
      <ProgLibraries />
      <ProgTools />
      <Section className="flex flex-col">
        <Section.Content className="flex px-10 justify-center">
          <img src={birBadge} alt="BIR Badge" />
        </Section.Content>
      </Section>
      <FooterComponent />
    </div>
  );
}

export default PortfolioPage;
