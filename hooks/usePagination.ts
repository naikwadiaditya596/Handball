import { useState, useMemo } from 'react';

interface UsePaginationOptions<T> {
  data: T[];
  itemsPerPage: number;
}

export const usePagination = <T,>({ data, itemsPerPage }: UsePaginationOptions<T>) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const currentData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  }, [data, currentPage, itemsPerPage]);

  const goToPage = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  return {
    currentPage,
    totalPages,
    currentData,
    goToPage,
  };
};
