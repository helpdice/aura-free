import { useState } from 'react';

// helpdice-ui
import { Text, Grid, Card, Container, Button, ButtonGroup } from '@helpdice/ui';

// project imports
import IncomeAreaChart from './IncomeAreaChart';

// ==============================|| DEFAULT - UNIQUE VISITOR ||============================== //

export default function UniqueVisitorCard() {
  const [view, setView] = useState('monthly'); // 'monthly' or 'weekly'

  return (
    <Container direction="column">
      <Grid.Container alignItems="center" justify="space-between">
        <Grid>
          <Text h5>Unique Visitor</Text>
        </Grid>
        <Grid>
          <Container direction="row" style={{ alignItems: 'center' }}>
            <ButtonGroup>
              <Button
                scale={0.5}
                auto
                onClick={() => setView('monthly')}
                color={view === 'monthly' ? 'primary' : 'secondary'}
                variant={view === 'monthly' ? 'outlined' : 'text'}
              >
                Month
              </Button>
              <Button
                scale={0.5}
                auto
                onClick={() => setView('weekly')}
                color={view === 'weekly' ? 'primary' : 'secondary'}
                variant={view === 'weekly' ? 'outlined' : 'text'}
              >
                Week
              </Button>
            </ButtonGroup>
          </Container>
        </Grid>
      </Grid.Container>
      <Card mt={0.5}>
        <IncomeAreaChart view={view} />
      </Card>
    </Container>
  );
}
