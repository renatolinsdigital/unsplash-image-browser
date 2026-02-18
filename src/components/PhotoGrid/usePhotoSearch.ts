import { useEffect, useState, useRef } from 'react';
import { PhotosRequest, PhotosResponse, UnsplashPhoto } from './UnsplashPhoto.model';
import { PHOTOS_PER_PAGE } from './PhotoGrid.config';

const UNSPLASH_API = 'https://api.unsplash.com/search/photos';

function usePhotoSearch({ searchQuery, pageNumber, KEY }: PhotosRequest) {
  const [hasMore, setHasMore] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [totalResults, setTotalResults] = useState(0);
  const [photos, setPhotos] = useState<UnsplashPhoto[]>([]);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setPhotos([]);
    setTotalResults(0);
  }, [searchQuery]);

  useEffect(() => {
    setHasMore(totalResults > photos.length);
  }, [totalResults, photos.length]);

  useEffect(() => {
    if (!searchQuery) {
      setIsLoading(false);
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsLoading(true);
    setHasError(false);

    const params = new URLSearchParams({
      query: searchQuery,
      per_page: String(PHOTOS_PER_PAGE),
      page: String(pageNumber ?? 1),
    });

    fetch(`${UNSPLASH_API}?${params}`, {
      headers: {
        Authorization: `Client-ID ${KEY}`,
      },
      signal: controller.signal,
    })
      .then(res => {
        if (!res.ok) throw new Error(`Unsplash API error: ${res.status}`);
        return res.json() as Promise<PhotosResponse>;
      })
      .then(data => {
        setPhotos(prev => [...prev, ...data.results]);
        setTotalResults(data.total);
        setIsLoading(false);
      })
      .catch(e => {
        if (e instanceof DOMException && e.name === 'AbortError') return;
        setHasError(true);
        setIsLoading(false);
        console.error('Failed to fetch photos:', e);
      });

    return () => controller.abort();
  }, [searchQuery, pageNumber, KEY]);

  return { isLoading, photos, hasError, hasMore };
}

export default usePhotoSearch;
