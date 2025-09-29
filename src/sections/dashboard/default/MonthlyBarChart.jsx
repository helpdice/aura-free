import { useTheme } from '@helpdice/theme';
import Chart from 'react-apexcharts';

const data = [80, 95, 70, 42, 65, 55, 78];
const xLabels = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

// ==============================|| MONTHLY BAR CHART ||============================== //

export default function MonthlyBarChart() {
  const theme = useTheme();
  const axisFonstyle = { fontSize: 10, fill: theme.palette.accents_3 };

  // return (
  //   <BarChart
  //     hideLegend
  //     height={380}
  //     series={[{ data, label: 'Series-1' }]}
  //     xAxis={[{ data: xLabels, scaleType: 'band', disableLine: true, disableTicks: true, tickLabelStyle: axisFonstyle }]}
  //     yAxis={[{ position: 'none' }]}
  //     slotProps={{ bar: { rx: 5, ry: 5 } }}
  //     axisHighlight={{ x: 'none' }}
  //     margin={{ left: 20, right: 20 }}
  //     colors={[theme.palette.secondary]}
  //     sx={{ '& .MuiBarElement-root:hover': { opacity: 0.6 } }}
  //   />
  // );

  return (
    <Chart
      type="bar"
      options={{
        chart: {
          id: 'basic-bar',
          toolbar: false
        },
        xaxis: {
          categories: xLabels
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
