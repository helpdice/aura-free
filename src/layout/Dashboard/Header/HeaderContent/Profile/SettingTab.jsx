import { useState } from 'react';
import { useNavigate } from 'react-router';

// ui
import { List } from '@helpdice/ui';
import { ListCenter, MessageCircle, QuestionCircle, UserCheck, UsersMore } from '@helpdice/icons';

// ==============================|| HEADER PROFILE - SETTING TAB ||============================== //

export default function SettingTab() {
  const iconSize = 20;
  const navigate = useNavigate();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleListItemClick = (event, index, route = '') => {
    setSelectedIndex(index);

    if (route && route !== '') {
      navigate(route);
    }
  };

  return (
    <List showHeading={false}>
      <List.Item leading={<QuestionCircle size={iconSize} />} primary="Support" />
      <List.Item
        leading={<UsersMore size={iconSize} />}
        selected={selectedIndex === 1}
        onClick={(event) => handleListItemClick(event, 1)}
        primary="Account Settings"
      />
      <List.Item
        leading={<UserCheck size={iconSize} />}
        primary="Privacy Center"
        selected={selectedIndex === 2}
        onClick={(event) => handleListItemClick(event, 2)}
      />
      <List.Item
        primary="Feedback"
        leading={<MessageCircle size={iconSize} />}
        selected={selectedIndex === 3}
        onClick={(event) => handleListItemClick(event, 3)}
      />
      <List.Item
        leading={<ListCenter size={iconSize} />}
        primary="History"
        selected={selectedIndex === 4}
        onClick={(event) => handleListItemClick(event, 4)}
      />
    </List>
  );
}
