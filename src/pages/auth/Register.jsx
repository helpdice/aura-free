import { Link } from 'react-router-dom';

import { Grid, Container, Text } from '@helpdice/ui';

// project imports
import AuthWrapper from 'sections/auth/AuthWrapper';
import FirebaseRegister from 'sections/auth/AuthRegister';

// ================================|| JWT - REGISTER ||================================ //

export default function Register() {
  return (
    <AuthWrapper>
      <Grid.Container gap={2}>
        <Grid xs={24}>
          <Container width="100%" direction="row" justify="space-between" alignItems="baseline">
            <Text h3>Sign up</Text>
            <Link to="/login" style={{ textDecoration: 'none' }}>
              Already have an account?
            </Link>
          </Container>
        </Grid>
        <Grid xs={24}>
          <FirebaseRegister />
        </Grid>
      </Grid.Container>
    </AuthWrapper>
  );
}
