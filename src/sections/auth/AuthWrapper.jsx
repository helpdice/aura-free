import PropTypes from 'prop-types';

import { Container, Grid } from '@helpdice/ui';
import { useMediaQuery } from '@helpdice/theme';

// project imports
import AuthFooter from 'components/cards/AuthFooter';
import Logo from 'components/logo';
import AuthCard from './AuthCard';

// assets
import AuthBackground from './AuthBackground';

// ==============================|| AUTHENTICATION - WRAPPER ||============================== //

export default function AuthWrapper({ children }) {
  const xs = useMediaQuery('xs');
  const sm = useMediaQuery('sm');
  const md = useMediaQuery('md');
  return (
    <Container direction="column" style={{ minHeight: '100vh' }}>
      <AuthBackground />
      <Grid.Container style={{ minHeight: '100vh' }}>
        <Grid pl={2} pr={2} mt={2} xs={24}>
          <Logo to="/" />
        </Grid>
        <Grid xs={24}>
          <Grid.Container
            justify="center"
            alignItems="center"
            style={{ minHeight: xs ? 'calc(100vh - 210px)' : sm ? 'calc(100vh - 134px)' : 'calc(100vh - 155px)' }}
          >
            <Grid>
              <AuthCard>{children}</AuthCard>
            </Grid>
          </Grid.Container>
        </Grid>
        <Grid style={{ padding: '1rem' }} xs={24}>
          <AuthFooter />
        </Grid>
      </Grid.Container>
    </Container>
  );
}

AuthWrapper.propTypes = { children: PropTypes.node };
