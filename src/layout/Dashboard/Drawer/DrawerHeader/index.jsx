import PropTypes from 'prop-types';

// project imports
import Logo from 'components/logo';
import { Container } from '@helpdice/ui';

// ==============================|| DRAWER HEADER ||============================== //

export default function DrawerHeader({ open }) {
  return (
    <Container
      direction="row"
      justify="center"
      alignItems="center"
      style={{
        minHeight: '60px',
        width: 'initial',
        paddingTop: '8px',
        paddingBottom: '8px',
        paddingLeft: open ? '24px' : 0
      }}
    >
      <Logo isIcon={!open} style={{ width: open ? 'auto' : 35, height: 35 }} />
    </Container>
  );
}

DrawerHeader.propTypes = { open: PropTypes.bool };
