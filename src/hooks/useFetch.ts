import { useState, useEffect } from 'react';

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

function useFetch<T>(url: string): UseFetchResult<T> {
  const [loading, setLoading] = useState<boolean>(true);
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string>('');
 
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true)
    setError('');

    async function getData() {
        try {
            const response = await fetch(url, { signal: controller.signal });
            
            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            const result: T = await response.json();
            setData(result);
        } catch(err) {
            if (err instanceof DOMException && err.name === 'AbortError') {
                return;
            }
            setError(err instanceof Error ? err.message : 'Something went wrong');
            setData(null)
        } finally {
            if (!controller.signal.aborted) {
                setLoading(false);
            }
        }
    }

    getData();
    
    return () => controller.abort();
  }, [url])

  return { loading, data, error};
}

export default useFetch;
