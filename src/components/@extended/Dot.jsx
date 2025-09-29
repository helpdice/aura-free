import PropTypes from 'prop-types';
import { useTheme } from '@helpdice/theme';

// project imports

export default function Dot({ color, size, variant, sx }) {
  const theme = useTheme();

  return (
    <div
      style={{
        width: size || 8,
        height: size || 8,
        borderRadius: '50%',
        ...(variant === 'outlined' ? { border: `1px solid ${theme.palette.border}` } : { bgcolor: theme.palette.background }),
        ...sx
      }}
    />
  );
}

Dot.propTypes = { color: PropTypes.any, size: PropTypes.number, variant: PropTypes.string, sx: PropTypes.any };
