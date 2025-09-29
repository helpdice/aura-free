import { useMemo } from 'react';

import { Container, LinkButton } from '@helpdice/ui';
import { useTheme, useMediaQuery } from '@helpdice/theme';
import HeaderContent from './HeaderContent';
import Search from './HeaderContent/Search';
import { handlerDrawerOpen, useGetMenuMaster } from 'api/menu';
import { DRAWER_WIDTH, MINI_DRAWER_WIDTH } from 'config';

// assets
import { MenuHamburger } from '@helpdice/icons';

// ==============================|| MAIN LAYOUT - HEADER ||============================== //

export default function Header() {
  const theme = useTheme();
  const downLG = useMediaQuery('md', { match: 'down' });

  const { menuMaster } = useGetMenuMaster();
  const drawerOpen = menuMaster.isDashboardDrawerOpened;

  // header content
  const headerContent = useMemo(() => <HeaderContent />, []);

  // common header
  const mainHeader = (
    <Container direction="row" style={{ padding: '0.5rem', gap: '10px' }} width="100%" alignItems="center" justify="space-between">
      <Container style={{ width: 'auto', gap: '10px' }} direction="row" alignItems="center">
        <LinkButton
          aria-label="open drawer"
          onClick={() => handlerDrawerOpen(!drawerOpen)}
          color="secondary"
          style={{
            width: '40px',
            color: 'text.primary',
            bgcolor: drawerOpen ? 'transparent' : 'grey.100',
            // ...theme.applyStyles('dark', { bgcolor: drawerOpen ? 'transparent' : 'background.default' }),
            marginLeft: { xs: 0, lg: -2 }
          }}
          icon={!drawerOpen ? <MenuHamburger /> : <MenuHamburger />}
        />
        {!downLG && <Search />}
      </Container>
      {headerContent}
    </Container>
  );

  // app-bar params
  const appBar = {
    position: 'fixed',
    color: 'inherit',
    elevation: 0,
    backgroundColor: theme.palette.background,
    borderBottom: '1px solid #dfdfdf',
    borderBottomColor: 'divider',
    zIndex: 1200,
    width: !downLG ? (drawerOpen ? `calc(100% - ${DRAWER_WIDTH}px)` : `calc(100% - ${MINI_DRAWER_WIDTH}px)`) : '100%'
  };

  return (
    <>
      {!downLG ? (
        <div
          style={{
            marginLeft: drawerOpen ? DRAWER_WIDTH : MINI_DRAWER_WIDTH,
            backgroundColor: theme.palette.background,
            width: `calc(100% - ${DRAWER_WIDTH}px)`,
            ...appBar
          }}
        >
          {mainHeader}
        </div>
      ) : (
        <div style={{ ...appBar }}>{mainHeader}</div>
      )}
    </>
  );
}
