import { useState, useMemo } from 'react';

export const useSearch = (items, searchFields = ['name', 'category']) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredItems = useMemo(() => {
    let filtered = items;

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(item =>
        searchFields.some(field =>
          item[field].toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    // Apply filter
    if (activeFilter !== 'All') {
      filtered = filtered.filter(item => 
        item.tag === activeFilter.replace(' ', '')
      );
    }

    return filtered;
  }, [items, searchQuery, activeFilter, searchFields]);

  return {
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    filteredItems,
  };
};