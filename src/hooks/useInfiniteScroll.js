import { useState, useEffect, useCallback } from 'react';

const useInfiniteScroll = (data, itemsPerPage = 6) => {
  const [displayedItems, setDisplayedItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = useCallback(() => {
    const startIndex = currentPage * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const newItems = data.slice(startIndex, endIndex);
    
    if (newItems.length > 0) {
      setDisplayedItems(prev => [...prev, ...newItems]);
      setCurrentPage(prev => prev + 1);
    }
    
    setHasMore(endIndex < data.length);
  }, [currentPage, data, itemsPerPage]);

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      
      if (scrollTop + clientHeight >= scrollHeight - 100 && hasMore) {
        loadMore();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasMore, loadMore]);

  useEffect(() => {
    setDisplayedItems([]);
    setCurrentPage(0);
    setHasMore(true);
  }, [data]);

  useEffect(() => {
    if (displayedItems.length === 0 && data.length > 0) {
      loadMore();
    }
  }, [displayedItems.length, data.length, loadMore]);

  return { displayedItems, hasMore, loadMore };
};

export default useInfiniteScroll;
