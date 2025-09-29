import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { Container } from '@helpdice/ui';
import { useMediaQuery } from '@helpdice/theme';
// project imports
import Drawer from './Drawer';
import Header from './Header';
import Footer from './Footer';
import Loader from 'components/Loader';
import Breadcrumbs from 'components/@extended/Breadcrumbs';

import { handlerDrawerOpen, useGetMenuMaster } from 'api/menu';

import { DRAWER_WIDTH, MINI_DRAWER_WIDTH } from 'config';

// ==============================|| MAIN LAYOUT ||============================== //

export default function DashboardLayout() {
  const { pathname } = useLocation();
  const { menuMasterLoading, menuMaster } = useGetMenuMaster();
  const downMD = useMediaQuery('md', { match: 'down' });
  const upMD = useMediaQuery('md', { match: 'up' });

  // set media wise responsive drawer
  useEffect(() => {
    handlerDrawerOpen(!downMD);
  }, [downMD]);

  if (menuMasterLoading) return <Loader />;

  const drawerOpen = menuMaster.isDashboardDrawerOpened;

  return (
    <div style={{ display: 'flex' }}>
      <Header />
      <Drawer />
      <main
        style={{
          width: upMD ? (drawerOpen ? `calc(100% - ${DRAWER_WIDTH}px)` : `calc(100% - ${MINI_DRAWER_WIDTH}px)`) : '100%',
          marginLeft: downMD ? 0 : drawerOpen ? `${DRAWER_WIDTH}px` : `${MINI_DRAWER_WIDTH}px`,
          flexGrow: 1,
          padding: '1rem'
        }}
      >
        <div style={{ height: '60px' }} />
        <Container
          direction="column"
          style={{
            position: 'relative',
            minHeight: 'calc(100vh - 110px)'
          }}
        >
          {!['/apps/profiles/account/my-account', '/dashboard', '/dashboard/default'].includes(pathname) && <Breadcrumbs />}
          <Outlet />
          <Footer />
        </Container>
      </main>
    </div>
  );
}
