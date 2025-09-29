import PropTypes from 'prop-types';
import { useRef, useState } from 'react';

import { LinkButton, Text, User, Tooltip, Card, Grid, Tabs, Menu } from '@helpdice/ui';
import { useTheme } from '@helpdice/theme';
import { Logout, Moon, Settings, User2 } from '@helpdice/icons';

// project imports
import ProfileTab from './ProfileTab';
import SettingTab from './SettingTab';

import avatar1 from 'assets/images/users/avatar-1.png';
import { useThemeContext } from '../../../../../theme.context';

// ==============================|| HEADER CONTENT - PROFILE ||============================== //

export default function Profile() {
  const theme = useTheme();
  const { toggleTheme } = useThemeContext();

  const anchorRef = useRef(null);
  const [open, setOpen] = useState(false);
  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }
    setOpen(false);
  };

  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const content = (
    <Card style={{ width: '320px' }}>
      <Card.Content pt={2}>
        <Grid.Container justifyContent="space-between" alignItems="center">
          <Grid xs={20}>
            <User src={avatar1} name="Jhon Doe">
              UI / UX Designer
            </User>
          </Grid>
          <Grid xs={4}>
            <Tooltip text="Logout">
              <LinkButton onClick={toggleTheme} iconRight={<Moon />} auto style={{ borderRadius: '25px' }} scale={0.8} />
            </Tooltip>
          </Grid>
        </Grid.Container>
      </Card.Content>
      <Tabs initialValue="1">
        <Tabs.Item label={<>Profile</>} value="1">
          <ProfileTab />
        </Tabs.Item>
        <Tabs.Item label={<>Settings</>} value="2">
          <SettingTab />
        </Tabs.Item>
      </Tabs>
    </Card>
  );

  return (
    <>
      <Menu
        anchor={
          <User
            src={avatar1}
            aria-label="open profile"
            aria-haspopup="true"
            ref={anchorRef}
            pl={1.5}
            pt={0.3}
            pb={0.3}
            pr={1.5}
            style={{ cursor: 'pointer', borderRadius: '5px' }}
            aria-controls={open ? 'profile-grow' : undefined}
            onClick={handleToggle}
            name="John Doe"
          />
        }
      >
        {content}
      </Menu>
    </>
  );
}

// TabPanel.propTypes = { children: PropTypes.node, value: PropTypes.number, index: PropTypes.number, other: PropTypes.any };
