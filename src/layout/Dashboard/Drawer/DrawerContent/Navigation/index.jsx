// helpdice-ui
import { Text, Container } from '@helpdice/ui';

// project import
import NavGroup from './NavGroup';
import menuItem from 'menu-items';

// ==============================|| DRAWER CONTENT - NAVIGATION ||============================== //

export default function Navigation() {
  const navGroups = menuItem.items.map((item) => {
    switch (item.type) {
      case 'group':
        return <NavGroup key={item.id} item={item} />;
      default:
        return (
          <Text key={item.id} h6 color="error" align="center">
            Fix - Navigation Group
          </Text>
        );
    }
  });

  return (
    <Container style={{ padding: '10px' }} direction="column" width="100%" pl={2} pr={2} pt={3}>
      {navGroups}
    </Container>
  );
}
