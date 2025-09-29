import PropTypes from 'prop-types';
// third-party
import SimpleBar from 'simplebar-react';
import { BrowserView, MobileView } from 'react-device-detect';

// scroll bar wrapper
// const SimpleBarStyle = styled(SimpleBar)(({ theme }) => ({
//   maxHeight: '100%',
//   '& .simplebar-scrollbar': {
//     '&:before': {
//       background: alpha(theme.palette.grey[500], 0.48),
//       ...theme.applyStyles('dark', { background: alpha(theme.palette.grey[200], 0.48) })
//     },
//     '&.simplebar-visible:before': {
//       opacity: 1
//     }
//   },
//   '& .simplebar-track': {
//     '&.simplebar-vertical': {
//       width: 10
//     }
//   },
//   '& .simplebar-track.simplebar-horizontal .simplebar-scrollbar': {
//     height: 6
//   },
//   '& .simplebar-mask': {
//     zIndex: 'inherit'
//   }
// }));

// ==============================|| SIMPLE SCROLL BAR ||============================== //

export default function SimpleBarScroll({ children, sx, ...other }) {
  // const theme = useTheme();

  return (
    <>
      <BrowserView
        style={{
          flexGrow: 1,
          height: '100%',
          overflow: 'hidden'
        }}
      >
        <SimpleBar clickOnTrack={false} sx={sx} data-simplebar-direction="ltr" {...other}>
          {children}
        </SimpleBar>
      </BrowserView>
      <MobileView>
        <div style={{ overflowX: 'auto', ...sx }} {...other}>
          {children}
        </div>
      </MobileView>
    </>
  );
}

SimpleBarScroll.propTypes = { children: PropTypes.any, sx: PropTypes.any, other: PropTypes.any };
