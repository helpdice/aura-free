import { QuestionCircle, Globe } from '@helpdice/icons';

// icons
const icons = {
  Globe,
  QuestionCircle
};

// ==============================|| MENU ITEMS - SAMPLE PAGE & DOCUMENTATION ||============================== //

const support = {
  id: 'page',
  title: 'Page',
  type: 'group',
  children: [
    {
      id: 'sample-page',
      title: 'Sample Page',
      type: 'item',
      url: '/sample-page',
      icon: icons.Globe
    }
  ]
};

export default support;
