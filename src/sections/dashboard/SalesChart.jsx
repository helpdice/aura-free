import { useState } from 'react';

import { Card, Container, Checkbox, Text } from '@helpdice/ui';
import { useTheme } from '@helpdice/theme';

import Chart from 'react-apexcharts';

// ==============================|| SALES COLUMN CHART ||============================== //

export default function SalesChart() {
  const theme = useTheme();

  const [showIncome, setShowIncome] = useState(true);
  const [showCostOfSales, setShowCostOfSales] = useState(true);

  const handleIncomeChange = () => {
    setShowIncome(!showIncome);
  };

  const handleCostOfSalesChange = () => {
    setShowCostOfSales(!showCostOfSales);
  };

  const valueFormatter = (value) => `$ ${value} Thousands`;
  const primaryColor = theme.palette.success;
  const warningColor = theme.palette.warning;

  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const _income = {
    data: [180, 90, 135, 114, 120, 145, 170, 200, 170, 230, 210, 180],
    label: 'Income',
    color: warningColor,
    valueFormatter
  };
  const _costOfGoods = {
    data: [120, 45, 78, 150, 168, 99, 180, 220, 180, 210, 220, 200],
    label: 'Cost of Sales',
    color: primaryColor,
    valueFormatter
  };

  const axisFonstyle = { fontSize: 10, fill: theme.palette.accents_2 };

  return (
    <Card>
      <Container direction="row" style={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <Text style={{ fontSize: 14 }} color="text.secondary">
            Net Profit
          </Text>
          <Text h4>$1560</Text>
        </div>
        {/* <Checkbox.Group>
          <Checkbox onChange={handleIncomeChange} value="sydney">
            Income
          </Checkbox>
          <Checkbox onChange={handleCostOfSalesChange} value="beijing">
            Cost of Sales
          </Checkbox>
        </Checkbox.Group> */}
      </Container>
      <Chart
        type="bar"
        height={350}
        options={{
          chart: {
            id: 'basic-bar',
            toolbar: false
          },
          xaxis: {
            categories: labels
          }
        }}
        series={[
          {
            name: _income.label,
            data: _income.data
          },
          {
            name: _costOfGoods.label,
            data: _costOfGoods.data
          }
        ]}
      />
    </Card>
  );
}
