import PropTypes from 'prop-types';
// helpdice-ui
import { Container, Text, List } from '@helpdice/ui';

// project import
import NavItem from './NavItem';
import { useGetMenuMaster } from 'api/menu';

export default function NavGroup({ item }) {
  const { menuMaster } = useGetMenuMaster();
  const drawerOpen = menuMaster.isDashboardDrawerOpened;

  const navCollapse = item.children?.map((menuItem) => {
    switch (menuItem.type) {
      case 'collapse':
        return (
          <Text key={menuItem.id} variant="caption" color="error" p={2.5}>
            collapse - only available in paid version
          </Text>
        );
      case 'item':
        return <NavItem key={menuItem.id} item={menuItem} level={1} />;
      default:
        return (
          <Text key={menuItem.id} h6 color="error" align="center">
            Fix - Group Collapse or Items
          </Text>
        );
    }
  });

  return (
    <>
      <List showHeading={drawerOpen} heading={item.title} style={{ marginBottom: drawerOpen ? 1.5 : 0, zIndex: 0 }}>
        {navCollapse}
      </List>
    </>
  );
}

NavGroup.propTypes = { item: PropTypes.object };
