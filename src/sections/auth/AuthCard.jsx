import PropTypes from 'prop-types';

// project imports
import { Card } from '@helpdice/ui';
import { useTheme, useMediaQuery } from '@helpdice/theme';

// ==============================|| AUTHENTICATION - CARD WRAPPER ||============================== //

export default function AuthCard({ children, ...other }) {
  const theme = useTheme();
  const upMd = useMediaQuery('md', { match: 'up' });

  return (
    <Card style={{ maxWidth: upMd ? 475 : 400, margin: { xs: 2.5, md: 3 }, '& > *': { flexGrow: 1, flexBasis: '50%' } }} shadow>
      <div style={{ p: { xs: 2, sm: 3, md: 4, xl: 5 } }}>{children}</div>
    </Card>
  );
}

AuthCard.propTypes = { children: PropTypes.any, other: PropTypes.any };
