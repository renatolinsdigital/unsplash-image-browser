import { useState } from 'react';
import BoxStyled from './components/BoxStyled/BoxStyled';
import TitleStyled from './components/TitleStyled/TitleStyled';
import TextStyled from './components/TextStyled/TextStyled';
import TextInput from './components/TextInput/TextInput';
import PhotoGrid from './components/PhotoGrid/PhotoGrid';
import { SearchIcon } from './icons';
import usePhotoSearch from './components/PhotoGrid/usePhotoSearch';

// Replace with your own Unsplash Access Key
// Get one at https://unsplash.com/developers
const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY || '';

function App() {
  const [searchText, setSearchText] = useState('');
  const [query, setQuery] = useState('nature');
  const [pageNumber, setPageNumber] = useState(1);

  const { isLoading, photos, hasError, hasMore } = usePhotoSearch({
    searchQuery: query,
    pageNumber,
    KEY: UNSPLASH_ACCESS_KEY,
  });

  const handleSearch = () => {
    const trimmed = searchText.trim();
    if (trimmed) {
      setQuery(trimmed);
      setPageNumber(1);
    }
  };

  const handleLoadMore = () => {
    if (hasMore && !isLoading) {
      setPageNumber(prev => prev + 1);
    }
  };

  return (
    <BoxStyled
      isVertical
      alignItems="center"
      justifyContent="flex-start"
      paddingTop={20}
      paddingBottom={20}
      paddingLeft={16}
      paddingRight={16}
      minHeight="100vh"
    >
      {/* Header */}
      <BoxStyled
        isVertical
        isStretched={false}
        alignItems="center"
        justifyContent="center"
        maxWidth={640}
        marginBottom={24}
      >
        <TitleStyled
          as="h1"
          fontSize="1.75rem"
          textAlign="center"
          isInUpperCase={false}
          color="#1F2937"
          marginTop={0}
          marginBottom={8}
        >
          Unsplash Image Browser
        </TitleStyled>
        <TextStyled
          color="#6B7280"
          fontSize={14}
          textAlign="center"
          paddingBottom={16}
        >
          Search millions of high-resolution photos from Unsplash
        </TextStyled>
      </BoxStyled>

      {/* Search Bar */}
      <BoxStyled
        isStretched={false}
        maxWidth={540}
        marginBottom={24}
        alignItems="center"
        justifyContent="center"
      >
        <TextInput
          value={searchText}
          placeHolder="Search photos…"
          leftIcon={<SearchIcon color="#9CA3AF" width={16} height={16} />}
          onChange={e => setSearchText(e?.target.value ?? '')}
          onENTERKeyPress={handleSearch}
          paddingLeft={12}
          paddingRight={12}
          paddingTop={10}
          paddingBottom={10}
          fontSize={14}
          minWidth={320}
        />
      </BoxStyled>

      {/* Error state */}
      {hasError && (
        <BoxStyled
          isStretched={false}
          justifyContent="center"
          alignItems="center"
          marginBottom={16}
        >
          <TextStyled color="#DC2626" fontSize={14} textAlign="center">
            Failed to load photos. Check your API key and try again.
          </TextStyled>
        </BoxStyled>
      )}

      {/* No API key warning */}
      {!UNSPLASH_ACCESS_KEY && (
        <BoxStyled
          isStretched={false}
          justifyContent="center"
          alignItems="center"
          marginBottom={16}
          maxWidth={540}
        >
          <TextStyled color="#D97706" fontSize={13} textAlign="center">
            No Unsplash API key configured. Create a .env file with VITE_UNSPLASH_ACCESS_KEY=your_key.
            Get a free key at unsplash.com/developers
          </TextStyled>
        </BoxStyled>
      )}

      {/* Photo Grid */}
      <BoxStyled
        isVertical
        maxWidth={1200}
        alignItems="center"
        justifyContent="flex-start"
        overflowY="visible"
      >
        <PhotoGrid
          photos={photos}
          isLoading={isLoading}
          onLoadMore={handleLoadMore}
        />
      </BoxStyled>
    </BoxStyled>
  );
}

export default App;
