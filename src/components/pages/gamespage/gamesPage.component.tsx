import useGTag from '../../../hooks/useGTag.hook';
import usePageTitle from '../../../hooks/usePageTitle.hook';
import { NightModeToggle } from '../../buttons';
import { Section } from '../../containers';
import { FooterComponent, HeaderComponent } from '../..';

export default function GamesPage() {
  useGTag('Games Page');
  usePageTitle('Games Page');

  return (
    <div className="bg-gray-100 dark:bg-gray-900 dark:text-gray-50 transition delay-300 duration-500 min-h-screen flex flex-col">
      <HeaderComponent ShowDescription={false} EnableLink={true} />
      <NightModeToggle />
      <Section className="flex flex-col flex-auto gap-4 py-10 px-4 lg:px-10">
        <Section.Title>
          <Section.Title.Gradient>My Custom Made games</Section.Title.Gradient>
        </Section.Title>
        <Section.Content>
          This page is still under construction, but I will be adding my custom-made games here in the future. (This
          page is still a work-in-progress, design and layout may change in the future.){' '}
          <p>
            These games I planned to make are inspired by the games that my wife has been playing on her phone, and I
            thought it would be fun to create my own versions of them. I will be adding more games in the future, so
            stay tuned!
          </p>
          <strong>TODO:</strong>
          <ul>
            <li>number pair game</li>
            <li>color arrangement game</li>
          </ul>
        </Section.Content>
      </Section>
      <FooterComponent />
    </div>
  );
}
