import { Grid, Container, Text, Link } from '@helpdice/ui';

// project imports
import AuthWrapper from 'sections/auth/AuthWrapper';
import AuthLogin from 'sections/auth/AuthLogin';

// ================================|| JWT - LOGIN ||================================ //

export default function Login() {
  return (
    <AuthWrapper>
      <Grid.Container gap={3}>
        <Grid xs={24}>
          <Container direction="row" style={{ alignItems: 'baseline', justifyContent: 'space-between', mb: { xs: -0.5, sm: 0.5 } }}>
            <Text h3>Login</Text>
            <Link color="default" href={'/register'} style={{ textDecoration: 'none' }}>
              Don&apos;t have an account?
            </Link>
          </Container>
        </Grid>
        <Grid>
          <AuthLogin />
        </Grid>
      </Grid.Container>
    </AuthWrapper>
  );
}
