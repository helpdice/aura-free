import PropTypes from 'prop-types';

// ui
import { List } from '@helpdice/ui';

// assets
// import EditOutlined from '@ant-design/icons/EditOutlined';
// import ProfileOutlined from '@ant-design/icons/ProfileOutlined';
// import LogoutOutlined from '@ant-design/icons/LogoutOutlined';
// import UserOutlined from '@ant-design/icons/UserOutlined';
// import WalletOutlined from '@ant-design/icons/WalletOutlined';
import { DocumentCheck, Edit, Logout, User, User2 } from '@helpdice/icons';

// ==============================|| HEADER PROFILE - PROFILE TAB ||============================== //

export default function ProfileTab() {
  const iconSize = 20;
  return (
    <List showHeading={false}>
      <List.Item leading={<Edit size={iconSize} />} primary="Edit Profile" />
      <List.Item leading={<User size={iconSize} />} primary="View Profile" />
      <List.Item leading={<User2 size={iconSize} />} primary="Social Profile" />
      <List.Item leading={<DocumentCheck size={iconSize} />} primary="Billing" />
      <List.Item leading={<Logout size={iconSize} />} primary="Logout" />
    </List>
  );
}

ProfileTab.propTypes = { handleLogout: PropTypes.func };
