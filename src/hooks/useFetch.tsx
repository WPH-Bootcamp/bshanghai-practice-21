import { useState, useEffect } from "react";

interface Props {
  url: string;
  method: string;
}

const useFetch = ({ url, method }: Props) => {
  const [data, setdata] = useState<unknown[]>([]); //data
  const [loading, setLoading] = useState<boolean>(false); // keadaan loading
  const [error, setError] = useState<Error | null | unknown>(null); // error

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);

        const response = await fetch(url, {
          method,
        });
        if (!response.ok) throw new Error("Error!");
        const data = await response.json();
        setdata(data);
      } catch (error: Error | unknown) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [method, url]);
  return {
    data,
    loading,
    error,
  };
};

export default useFetch;
