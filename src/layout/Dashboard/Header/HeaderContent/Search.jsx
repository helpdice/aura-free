// helpdice-ui
import { Search as SearchIcon } from '@helpdice/icons';
import { Input } from '@helpdice/ui';

// ==============================|| HEADER CONTENT - SEARCH ||============================== //

export default function Search() {
  return (
    <>
      <div style={{ width: { xs: '100%', md: 224 } }}>
        <Input size="small" id="header-search" icon={<SearchIcon />} aria-describedby="header-search-text" placeholder="Ctrl + K" />
      </div>
    </>
  );
}
