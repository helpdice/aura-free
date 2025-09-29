import { Text, Container, Link } from '@helpdice/ui';
import { useMediaQuery } from '@helpdice/theme';

// ==============================|| FOOTER - AUTHENTICATION ||============================== //

export default function AuthFooter() {
  const smUp = useMediaQuery('sm', { match: 'up' });
  return (
    <Container
      direction={smUp ? 'row' : 'column'}
      justify={smUp ? 'space-between' : 'center'}
      style={{ gap: '1rem', textAlign: smUp ? 'inherit' : 'center' }}
    >
      <Text margin={0} color="secondary">
        © Made with love by Team{' '}
        <Link href="https://ui.helpdice.com/" target="_blank" underline="hover">
          Helpdice
        </Link>
      </Text>
      <Container
        direction={smUp ? 'row' : 'column'}
        justify={smUp ? 'space-between' : 'center'}
        style={{ gap: '1rem', textAlign: smUp ? 'inherit' : 'center', width: 'auto' }}
      >
        <Link margin={0} color="secondary" href="https://helpdice.com/terms/" target="_blank" underline="hover">
          Terms and Conditions
        </Link>
        <Link margin={0} color="secondary" href="https://helpdice.com/privacy/" target="_blank" underline="hover">
          Privacy Policy
        </Link>
      </Container>
    </Container>
  );
}
