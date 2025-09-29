import { RouterProvider } from 'react-router-dom';
import router from 'routes';

import ScrollTop from 'components/ScrollTop';
import { ThemeProvider } from './theme.context';

// ==============================|| APP - THEME, ROUTER, LOCAL ||============================== //

export default function App() {
  return (
    <ThemeProvider>
      <ScrollTop>
        <RouterProvider router={router} />
      </ScrollTop>
    </ThemeProvider>
  );
}
