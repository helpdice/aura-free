// ui
import { Container, LinkButton, Spacer } from '@helpdice/ui';
import { useMediaQuery } from '@helpdice/theme';
// project imports
import Profile from './Profile';
import Notification from './Notification';
import MobileSection from './MobileSection';

// ==============================|| HEADER - CONTENT ||============================== //

export default function HeaderContent() {
  const downLG = useMediaQuery('md', { match: 'down' });

  return (
    <>
      {/* {downLG && <div style={{ width: '100%', ml: 1 }} />} */}
      <Container style={{ width: 'auto', gap: '10px' }} direction="row" alignItems="center">
        <Notification />
        <Spacer width={0.5} />
        {!downLG && <Profile />}
        {downLG && <MobileSection />}
      </Container>
    </>
  );
}
