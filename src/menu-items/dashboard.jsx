// assets
import { Bookmark } from '@helpdice/icons';

// icons
const icons = {
  Bookmark
};

// ==============================|| MENU ITEMS - DASHBOARD ||============================== //

const dashboard = {
  id: 'group-dashboard',
  title: 'Navigation',
  type: 'group',
  children: [
    {
      id: 'dashboard',
      title: 'Dashboard',
      type: 'item',
      url: '/dashboard/default',
      icon: icons.Bookmark,
      breadcrumbs: false
    }
  ]
};

export default dashboard;
