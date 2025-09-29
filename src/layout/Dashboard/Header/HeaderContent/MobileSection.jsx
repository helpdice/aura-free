import { useEffect, useRef, useState } from 'react';

// ui-components
import { LinkButton, Popover } from '@helpdice/ui';
import { MenuVertical } from '@helpdice/icons';

// project imports
import Search from './Search';
import Profile from './Profile';

// ==============================|| HEADER CONTENT - MOBILE ||============================== //

export default function MobileSection() {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef(null);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }

    setOpen(false);
  };

  const prevOpen = useRef(open);
  useEffect(() => {
    if (prevOpen.current === true && open === false) {
      // anchorRef.current.focus();
    }

    prevOpen.current = open;
  }, [open]);

  return (
    <>
      <Popover
        child={
          <>
            <Search />
            <Profile />
          </>
        }
      >
        <LinkButton
          style={{
            color: 'text.primary',
            backgroundColor: open ? '#dfdfdf' : '#efefef'
          }}
          aria-label="open more menu"
          ref={anchorRef}
          aria-controls={open ? 'menu-list-grow' : undefined}
          aria-haspopup="true"
          onClick={handleToggle}
          color="secondary"
          icon={<MenuVertical />}
        />
      </Popover>
    </>
  );
}
