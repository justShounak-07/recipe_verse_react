import { useState, useEffect } from "react";

function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null); //set data from API and updates the data.

  const [error, setError] = useState<string | null>(null); //set error state either string or null.
  const [loading, setLoading] = useState(true); //set loading state

  useEffect(() => {
    const controller = new AbortController();
    //AbortController auto reject/handles the request and allowd to fetch in order of the request generated.

    const fetchRecipe = async () => {
      setError(null);
      setLoading(true);
      try {
        const response = await fetch(url, { signal: controller.signal }); //passing the signal to fetch the next data.
        if (!response.ok) {
          throw new Error(`Request Failed (${response.status})`);

          // handle no response seperately in App.jsx
        }
        const result = (await response.json()) as T;
        setData(result);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
    // cleanup fucntion- needs a way to clean up resources or ongoing operations associated with the previous effect.
    return () => {
      controller.abort(); //cancelling the remaining request
    };
  }, [url]);
  return { data, error, loading };
}

export default useFetch;
