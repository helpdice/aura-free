// helpdice-ui
import { Text, Card, Avatar, Grid, Button, Container, List, Description } from '@helpdice/ui';
import { useMediaQuery } from '@helpdice/theme';
// project imports
import AnalyticEcommerce from 'components/cards/statistics/AnalyticEcommerce';
import MonthlyBarChart from 'sections/dashboard/default/MonthlyBarChart';
import ReportAreaChart from 'sections/dashboard/default/ReportAreaChart';
import UniqueVisitorCard from 'sections/dashboard/default/UniqueVisitorCard';
import SaleReportCard from 'sections/dashboard/default/SaleReportCard';
import OrdersTable from 'sections/dashboard/default/OrdersTable';

// assets
import { Gift, MessageCircle, Settings } from '@helpdice/icons';

// import GiftOutlined from '@ant-design/icons/GiftOutlined';
// import MessageOutlined from '@ant-design/icons/MessageOutlined';
// import SettingOutlined from '@ant-design/icons/SettingOutlined';

import avatar1 from 'assets/images/users/avatar-1.png';
import avatar2 from 'assets/images/users/avatar-2.png';
import avatar3 from 'assets/images/users/avatar-3.png';
import avatar4 from 'assets/images/users/avatar-4.png';

// ==============================|| DASHBOARD - DEFAULT ||============================== //

export default function DashboardDefault() {
  const md = useMediaQuery('md');
  return (
    <Grid.Container gap={3}>
      <Grid xs={24}>
        <Text h5>Dashboard</Text>
      </Grid>
      <Grid xs={24} sm={12} md={8} lg={6}>
        <AnalyticEcommerce title="Total Page Views" count="4,42,236" percentage={59.3} extra="35,000" />
      </Grid>
      <Grid xs={24} sm={12} md={8} lg={6}>
        <AnalyticEcommerce title="Total Users" count="78,250" percentage={70.5} extra="8,900" />
      </Grid>
      <Grid xs={24} sm={12} md={8} lg={6}>
        <AnalyticEcommerce title="Total Order" count="18,800" percentage={27.4} isLoss color="warning" extra="1,943" />
      </Grid>
      <Grid xs={24} sm={12} md={8} lg={6}>
        <AnalyticEcommerce title="Total Sales" count="35,078" percentage={27.4} isLoss color="warning" extra="20,395" />
      </Grid>
      <Grid style={{ display: md ? 'block' : 'none' }} md={16} />
      {/* row 2 */}
      <Grid xs={24} md={8} lg={16}>
        <UniqueVisitorCard />
      </Grid>
      <Grid direction="column" xs={24} md={10} lg={8}>
        <Grid.Container alignItems="center" justifyContent="space-between">
          <Grid>
            <Text h5>Income Overview</Text>
          </Grid>
          <Grid />
        </Grid.Container>
        <Card style={{ mt: 2 }}>
          <div sx={{ p: 3, pb: 0 }}>
            <Container direction="column" gap={1}>
              <Text h6>This Week Statistics</Text>
              <Text h3>$7,650</Text>
            </Container>
          </div>
          <MonthlyBarChart />
        </Card>
      </Grid>
      {/* row 3 */}
      <Grid direction="column" xs={24} md={14} lg={16}>
        <Grid.Container alignItems="center" justifyContent="space-between">
          <Grid>
            <Text h5>Recent Orders</Text>
          </Grid>
        </Grid.Container>
        <Card>
          <OrdersTable />
        </Card>
      </Grid>
      <Grid direction="column" xs={24} md={10} lg={8}>
        <Grid.Container alignItems="center" justifyContent="space-between">
          <Grid>
            <Text h5>Analytics Report</Text>
          </Grid>
        </Grid.Container>
        <Card>
          <List showHeading={false}>
            <List.Item alignItems="start" direction="column" showTitle>
              <Text mt={0}>Company Finance Growth</Text>
              <Text h5>+45.14%</Text>
            </List.Item>
            <List.Item alignItems="start" direction="column" showTitle>
              <Text mt={0}>Company Expenses Ratio</Text>
              <Text h5>0.58%</Text>
            </List.Item>
            <List.Item alignItems="start" direction="column">
              <Text mt={0}>Business Risk Cases</Text>
              <Text h5>Low</Text>
            </List.Item>
          </List>
          <ReportAreaChart />
        </Card>
      </Grid>
      {/* row 4 */}
      <Grid direction="column" xs={24} md={14} lg={16}>
        <SaleReportCard />
      </Grid>
      <Grid direction="column" xs={24} md={10} lg={8}>
        <Grid.Container alignItems="center" justifyContent="space-between">
          <Grid>
            <Text variant="h5">Transaction History</Text>
          </Grid>
          <Grid />
        </Grid.Container>
        <Card>
          <List showHeading={false}>
            <List.Item
              trailing={
                <Container width="auto" direction="column" style={{ alignItems: 'flex-end' }}>
                  <Text margin={0} variant="subtitle1" noWrap>
                    + $1,430
                  </Text>
                  <Text h6 color="secondary" noWrap>
                    78%
                  </Text>
                </Container>
              }
              leading={<Gift />}
              primary="Order"
              secondary="Today, 2:00 AM"
              justify="space-between"
              showTitle
            />
            <List.Item
              showTitle
              leading={<MessageCircle />}
              primary="Order"
              secondary="5 August, 1:45 PM"
              justify="space-between"
              trailing={
                <Container direction="column" style={{ alignItems: 'flex-end' }}>
                  <Text margin={0} variant="subtitle1" noWrap>
                    + $302
                  </Text>
                  <Text h6 color="secondary" noWrap>
                    8%
                  </Text>
                </Container>
              }
            />
            <List.Item
              leading={<Settings />}
              primary="Order"
              secondary="7 hours ago"
              justify="space-between"
              trailing={
                <Container direction="column" style={{ alignItems: 'flex-end' }}>
                  <Text margin={0} variant="subtitle1" noWrap>
                    + $682
                  </Text>
                  <Text h6 color="secondary" noWrap>
                    16%
                  </Text>
                </Container>
              }
            />
          </List>
        </Card>
        <Card mt={2}>
          <Container style={{ padding: '10px' }} direction="column">
            <Text h5>Help & Support Chat</Text>
            <Text color="secondary">Typical replay within 5 min</Text>
            <Avatar.Group ml={1}>
              <Avatar alt="Remy Sharp" src={avatar1} stacked />
              <Avatar alt="Travis Howard" src={avatar2} stacked />
              <Avatar alt="Cindy Baker" src={avatar3} stacked />
              <Avatar alt="Agnes Walker" src={avatar4} stacked />
            </Avatar.Group>
          </Container>
          <Button scale={0.7} mt={0.8} color="default">
            Need Help?
          </Button>
        </Card>
      </Grid>
    </Grid.Container>
  );
}
