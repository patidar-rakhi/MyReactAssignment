import { useState, useEffect } from 'react';
import axios from 'axios';
import { saveToCache, getFromCache } from '../utils/Storage';

export interface Article {
  title: string;
  description: string;
  url: string;
  urlToImage?: string;
  publishedAt: string;
}

const API_KEY = '1478cfa469c74c1fa1210d7cd1876d1d';
const PAGE_SIZE = 10;
const CACHE_KEY = 'cached_articles';

export function useNewsArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchArticles(pageToFetch = 1, refresh = false) {
    if (loading) return;
    setLoading(true);
    try {
      if (refresh) 
      setRefreshing(true);

      const response = await axios.get(
        `https://newsapi.org/v2/top-headlines?sources=bbc-news&page=${pageToFetch}&pageSize=${PAGE_SIZE}&apiKey=${API_KEY}`
      );

      const newArticles = response.data.articles as Article[];

      const updatedArticles = refresh ? newArticles : [...articles, ...newArticles];
      setArticles(updatedArticles);

      await saveToCache(CACHE_KEY, updatedArticles);

      setError(null);
    } catch (err) {
      const cachedArticles = await getFromCache<Article[]>(CACHE_KEY);
      if (cachedArticles)
       setArticles(cachedArticles);
      setError('Showing cached data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    fetchArticles();
  }, []);

  const loadMore = () => {
  if (loading) return;

  setPage(prevPage => {
    const nextPage = prevPage + 1;
    fetchArticles(nextPage);
    return nextPage;
  });
};

  const refresh = () => {
    setPage(1);
    fetchArticles(1, true);
  };

  return { articles, loading, error, refreshing, loadMore, refresh };
}
