import PropTypes from 'prop-types';
import { useLocation, matchPath } from 'react-router-dom';

// helpdice-ui
import { Avatar, Text, LinkButton, Container, Link, Badge } from '@helpdice/ui';
import { useMediaQuery } from '@helpdice/theme';

import { handlerDrawerOpen, useGetMenuMaster } from 'api/menu';

// ==============================|| NAVIGATION - LIST ITEM ||============================== //

export default function NavItem({ item, level, isParents = false, setSelectedID }) {
  const { menuMaster } = useGetMenuMaster();
  const drawerOpen = menuMaster.isDashboardDrawerOpened;

  const downLG = useMediaQuery((breakpoint) => breakpoint == 'lg');

  let itemTarget = '_self';
  if (item.target) {
    itemTarget = '_blank';
  }

  const itemHandler = () => {
    if (downLG) handlerDrawerOpen(false);

    if (isParents && setSelectedID) {
      setSelectedID(item.id);
    }
  };

  const Icon = item.icon;
  const itemIcon = item.icon ? (
    <Icon
      style={{
        fontSize: drawerOpen ? '1rem' : '1.25rem',
        ...(isParents && { fontSize: 20, stroke: '1.5' })
      }}
    />
  ) : (
    false
  );

  const { pathname } = useLocation();
  const isSelected = !!matchPath({ path: item?.link ? item.link : item.url, end: false }, pathname);

  const textColor = 'text.primary';
  const iconSelectedColor = 'primary.main';

  return (
    <li style={{ all: 'unset', position: 'relative', background: isSelected ? '#343434' : '' }}>
      <a
        style={{ all: 'unset', cursor: 'pointer', ':hover': { backgroundColor: '#dfdfdf' } }}
        href={item.url}
        target={itemTarget}
        disabled={item.disabled}
        selected={isSelected}
        // sx={(theme) => ({
        //   zIndex: 1201,
        //   pl: drawerOpen ? `${level * 28}px` : 1.5,
        //   py: !drawerOpen && level === 1 ? 1.25 : 1,
        //   ...(drawerOpen && {
        //     '&:hover': { bgcolor: 'primary.lighter', ...theme.applyStyles('dark', { bgcolor: 'divider' }) },
        //     '&.Mui-selected': {
        //       bgcolor: 'primary.lighter',
        //       ...theme.applyStyles('dark', { bgcolor: 'divider' }),
        //       borderRight: '2px solid',
        //       borderColor: 'primary.main',
        //       color: iconSelectedColor,
        //       '&:hover': { color: iconSelectedColor, bgcolor: 'primary.lighter', ...theme.applyStyles('dark', { bgcolor: 'divider' }) }
        //     }
        //   }),
        //   ...(!drawerOpen && {
        //     '&:hover': { bgcolor: 'transparent' },
        //     '&.Mui-selected': { '&:hover': { bgcolor: 'transparent' }, bgcolor: 'transparent' }
        //   })
        // })}
        onClick={() => itemHandler()}
      >
        <div style={{ padding: '5px 8px', display: 'flex', alignItems: 'center', height: '30px', gap: '10px' }}>
          {itemIcon && itemIcon}
          {(drawerOpen || (!drawerOpen && level !== 1)) && (
            <Text margin={0} h6 style={{ color: isSelected ? iconSelectedColor : textColor }}>
              {item.title}
            </Text>
          )}
          {/* {(drawerOpen || (!drawerOpen && level !== 1)) && item.chip && (
            <Chip
              color={item.chip.color}
              variant={item.chip.variant}
              size={item.chip.size}
              label={item.chip.label}
              avatar={item.chip.avatar && <Avatar>{item.chip.avatar}</Avatar>}
            />
          )} */}
        </div>
      </a>
      {(drawerOpen || (!drawerOpen && level !== 1)) &&
        item?.actions &&
        item?.actions.map((action, index) => {
          const ActionIcon = action.icon;
          const callAction = action?.function;
          return (
            <LinkButton
              key={index}
              {...(action.type === 'function' && {
                onClick: (event) => {
                  event.stopPropagation();
                  callAction();
                }
              })}
              {...(action.type === 'link' && {
                component: Link,
                to: action.url,
                target: action.target ? '_blank' : '_self'
              })}
              color="secondary"
              variant="outlined"
              style={{
                position: 'absolute',
                top: 12,
                right: 20,
                zIndex: 1202,
                width: 20,
                height: 20,
                mr: -1,
                ml: 1,
                color: 'secondary.dark',
                borderColor: isSelected ? 'primary.light' : 'secondary.light'
                // '&:hover': { borderColor: isSelected ? 'primary.main' : 'secondary.main' }
              }}
            >
              <ActionIcon style={{ fontSize: '0.625rem' }} />
            </LinkButton>
          );
        })}
    </li>
  );
}

NavItem.propTypes = {
  item: PropTypes.any,
  level: PropTypes.number,
  isParents: PropTypes.bool,
  setSelectedID: PropTypes.oneOfType([PropTypes.any, PropTypes.func])
};
