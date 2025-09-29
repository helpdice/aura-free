import { Text, Link, Container } from '@helpdice/ui';

export default function Footer() {
  return (
    <Container
      direction="row"
      style={{ alignItems: 'center', justifyContent: 'space-between', padding: '24px 16px 0px', marginTop: 'auto' }}
    >
      <Text small>
        &copy; All rights reserved{' '}
        <Link href="" target="_blank" underline="hover">
          Helpdice
        </Link>
      </Text>
      <Container direction="row" style={{ gap: '1.5rem', alignItems: 'center', width: 'auto', justifyContent: 'space-between' }}>
        <Link href="#" target="_blank" variant="caption" color="text.primary">
          About us
        </Link>
        <Link href="#" target="_blank" variant="caption" color="text.primary">
          Privacy
        </Link>
        <Link href="#" target="_blank" variant="caption" color="text.primary">
          Terms
        </Link>
      </Container>
    </Container>
  );
}
