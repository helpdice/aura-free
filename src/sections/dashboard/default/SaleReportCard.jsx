import { useState } from 'react';

import { Container, Grid, Text } from '@helpdice/ui';

// project imports
import SalesChart from 'sections/dashboard/SalesChart';

// sales report status
const status = [
  {
    value: 'today',
    label: 'Today'
  },
  {
    value: 'month',
    label: 'This Month'
  },
  {
    value: 'year',
    label: 'This Year'
  }
];

// ==============================|| DEFAULT - SALES REPORT ||============================== //

export default function SaleReportCard() {
  const [value, setValue] = useState('today');

  return (
    <>
      <Container>
        <Text h5>Sales Report</Text>
      </Container>
      <SalesChart />
    </>
  );
}
