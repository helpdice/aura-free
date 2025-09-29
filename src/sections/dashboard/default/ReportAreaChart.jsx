import { useTheme } from '@helpdice/theme';
import Chart from 'react-apexcharts';

const data = [58, 115, 28, 83, 63, 75, 35];
const labels = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// ==============================|| REPORT AREA CHART ||============================== //

export default function ReportAreaChart() {
  const theme = useTheme();
  const axisFonstyle = { fill: theme.palette.accents_2 };

  return (
    <Chart
      type="line"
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
          name: 'series-1',
          data: data
        }
      ]}
    />
  );
}
