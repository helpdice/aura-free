import PropTypes from 'prop-types';

// ui-components
import { Link } from '@helpdice/ui';

// project imports
import Logo from './LogoMain';
import LogoIcon from './LogoIcon';
import { APP_DEFAULT_PATH } from 'config';

// ==============================|| MAIN LOGO ||============================== //

export default function LogoSection({ reverse, isIcon, style, to }) {
  return (
    <Link style={style} href={to || APP_DEFAULT_PATH}>
      {/* {isIcon ? <LogoIcon /> : <Logo reverse={reverse} />} */}
    </Link>
  );
}

LogoSection.propTypes = { reverse: PropTypes.bool, isIcon: PropTypes.bool, sx: PropTypes.any, to: PropTypes.any };
