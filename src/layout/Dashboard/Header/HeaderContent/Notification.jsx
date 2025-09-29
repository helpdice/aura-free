import { useRef, useState } from 'react';

import { LinkButton, Badge, Text, Avatar, Card, Menu, Tooltip, Container, List } from '@helpdice/ui';
import { useMediaQuery } from '@helpdice/theme';
// assets
// import BellOutlined from '@ant-design/icons/BellOutlined';
// import CheckCircleOutlined from '@ant-design/icons/CheckCircleOutlined';
// import GiftOutlined from '@ant-design/icons/GiftOutlined';
// import MessageOutlined from '@ant-design/icons/MessageOutlined';
// import SettingOutlined from '@ant-design/icons/SettingOutlined';

import { Bell, CheckCircle, Gift, MessageCircle } from '@helpdice/icons';

// ==============================|| HEADER CONTENT - NOTIFICATION ||============================== //

export default function Notification() {
  const downMD = useMediaQuery((breakpoint) => breakpoint == 'md');
  const anchorRef = useRef(null);
  const [read, setRead] = useState(2);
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

  const content = () => (
    <Card style={{ width: '350px' }}>
      <Container direction="row" justify="space-between" alignItems="center">
        <Text>Notification</Text>
        {read > 0 && (
          <Tooltip title="Mark as all read">
            <LinkButton icon={<CheckCircle style={{ fontSize: '1.15rem' }} />} onClick={() => setRead(0)}>
              Read All
            </LinkButton>
          </Tooltip>
        )}
      </Container>
      <List showHeading={false}>
        <List.Item
          justify="space-between"
          selected={read > 0}
          trailing={
            <Text small noWrap>
              3:00 AM
            </Text>
          }
          leading={
            <Avatar>
              <Gift />
            </Avatar>
          }
          primary={
            <>
              It&apos;s{' '}
              <Text span variant="subtitle1">
                Cristina danny&apos;s
              </Text>{' '}
              birthday today. {'2 min ago'}
            </>
          }
        />
        <List.Item
          trailing={
            <Text small noWrap>
              6:00 AM
            </Text>
          }
          leading={
            <Avatar>
              <MessageCircle />
            </Avatar>
          }
          primary={
            <>
              <Text span>Aida Burg</Text> commented your post. {'5 August'}
            </>
          }
        />
        {/* <List.Item
          component={ListItemButton}
          divider
          selected={read > 0}
          secondaryAction={
            <Text variant="caption" noWrap>
              2:45 PM
            </Text>
          }
        >
          <ListItemAvatar>
            <Avatar sx={{ color: 'error.main', bgcolor: 'error.lighter' }}>
              <SettingOutlined />
            </Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={
              <Text variant="h6">
                Your Profile is Complete &nbsp;
                <Text component="span" variant="subtitle1">
                  60%
                </Text>{' '}
              </Text>
            }
            secondary="7 hours ago"
          />
        </List.Item>
        <List.Item
          component={ListItemButton}
          divider
          secondaryAction={
            <Text variant="caption" noWrap>
              9:10 PM
            </Text>
          }
        >
          <ListItemAvatar>
            <Avatar sx={{ color: 'primary.main', bgcolor: 'primary.lighter' }}>C</Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={
              <Text variant="h6">
                <Text component="span" variant="subtitle1">
                  Cristina Danny
                </Text>{' '}
                invited to join{' '}
                <Text component="span" variant="subtitle1">
                  Meeting.
                </Text>
              </Text>
            }
            secondary="Daily scrum meeting time"
          />
        </List.Item> */}
        {/* <ListItemButton sx={{ textAlign: 'center', py: `${12}px !important` }}>
          <ListItemText
            primary={
              <Text variant="h6" color="primary">
                View All
              </Text>
            }
          />
        </ListItemButton> */}
      </List>
    </Card>
  );

  // <LinkButton
  //           color="secondary"
  //           variant="light"
  //           sx={(theme) => ({
  //             color: 'text.primary',
  //             bgcolor: open ? 'grey.100' : 'transparent',
  //             ...theme.applyStyles('dark', { bgcolor: open ? 'background.default' : 'transparent' })
  //           })}
  //           aria-label="open profile"
  //           ref={anchorRef}
  //           aria-controls={open ? 'profile-grow' : undefined}
  //           aria-haspopup="true"

  //           icon={

  //           }
  //         />

  return (
    <>
      <Menu
        position="bottom-right"
        anchor={
          <Badge.Anchor style={{ backgroundColor: open ? '' : '' }}>
            <Bell size={18} onClick={handleToggle} />
            <Badge scale={0.3}>{read}</Badge>
          </Badge.Anchor>
        }
      >
        {content}
      </Menu>
    </>
  );
}
