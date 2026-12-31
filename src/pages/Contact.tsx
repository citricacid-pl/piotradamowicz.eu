import contact from '../../content/contact.json';
import SectionPage from '../components/SectionPage';

export const Component = () => (
  <SectionPage section="contact">
    {contact.map(({ name, handle, url }) => (
      <p key={url}>{name}: <a href={url}>{handle}</a></p>
    ))}
  </SectionPage>
);
