import PropTypes from 'prop-types';

import { Text, Grid, Badge, Card, Container } from '@helpdice/ui';
import { useTheme } from '@helpdice/theme';

// assets
import { ChevronUp, ChevronDown } from '@helpdice/icons';

const iconSX = { fontSize: '0.75rem', color: 'inherit', marginLeft: 0, marginRight: 0 };

export default function AnalyticEcommerce({ color = 'primary', title, count, percentage, isLoss, extra }) {
  const theme = useTheme();
  return (
    <Card>
      <Container style={{ gap: '0.5rem' }}>
        <Text h6>{title}</Text>
        <Grid.Container gap={1} alignItems="center">
          <Grid>
            <Text h4 margin={0} color="inherit">
              {count}
            </Text>
          </Grid>
          {percentage && (
            <Grid>
              <Badge color="default" icon={isLoss ? <ChevronDown style={iconSX} /> : <ChevronUp style={iconSX} />}>
                {`${percentage}%`}
              </Badge>
            </Grid>
          )}
        </Grid.Container>
      </Container>
      <Container pt={2}>
        <Text small color="default">
          You made an extra{' '}
          <Text span style={{ color: theme.palette.purple }}>
            {extra}
          </Text>{' '}
          this year
        </Text>
      </Container>
    </Card>
  );
}

AnalyticEcommerce.propTypes = {
  color: PropTypes.string,
  title: PropTypes.string,
  count: PropTypes.string,
  percentage: PropTypes.number,
  isLoss: PropTypes.bool,
  extra: PropTypes.string
};
