import PropTypes from 'prop-types';
import { useMemo } from 'react';

import { Drawer } from '@helpdice/ui';
import { useMediaQuery } from '@helpdice/theme';
// project imports
import DrawerHeader from './DrawerHeader';
import DrawerContent from './DrawerContent';

import { DRAWER_WIDTH, MINI_DRAWER_WIDTH } from 'config';
import { handlerDrawerOpen, useGetMenuMaster } from 'api/menu';

// ==============================|| MAIN LAYOUT - DRAWER ||============================== //

export default function MainDrawer({ window }) {
  const { menuMaster } = useGetMenuMaster();
  const drawerOpen = menuMaster.isDashboardDrawerOpened;
  const xs = useMediaQuery('xs');
  const downLG = useMediaQuery('md', { match: 'down' });

  // responsive drawer container
  const container = window !== undefined ? () => window().document.body : undefined;

  // header content
  const drawerContent = useMemo(() => <DrawerContent />, []);
  const drawerHeader = useMemo(() => <DrawerHeader open={drawerOpen} />, [drawerOpen]);

  return (
    <nav
      style={{ flexShrink: { md: 0 }, zIndex: 1200, borderRight: '1px solid #dfdfdf', position: 'fixed', height: '100vh' }}
      aria-label="mailbox folders"
    >
      {!downLG ? (
        <div style={{ width: drawerOpen ? DRAWER_WIDTH : MINI_DRAWER_WIDTH }}>
          {drawerHeader}
          {drawerContent}
        </div>
      ) : (
        <Drawer
          visible={drawerOpen}
          placement="left"
          onClose={() => handlerDrawerOpen(!drawerOpen)}
          ModalProps={{ keepMounted: true }}
          style={{
            // display: xs ? (drawerOpen ? 'block' : 'none') : 'none',
            width: DRAWER_WIDTH,
            borderRadius: 0
            // '& .MuiDrawer-paper': {
            //   boxSizing: 'border-box',
            //   width: DRAWER_WIDTH,
            //   borderRight: '1px solid',
            //   borderRightColor: 'divider',
            //   boxShadow: 'inherit'
            // }
          }}
        >
          {drawerHeader}
          {drawerContent}
        </Drawer>
      )}
    </nav>
  );
}

MainDrawer.propTypes = { window: PropTypes.func };
