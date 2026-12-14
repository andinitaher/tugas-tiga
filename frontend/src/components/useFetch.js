import { useState, useEffect } from "react";

export default function useFetch(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let aktif = true;
    setLoading(true);
    setError(null);

    // jeda minimal 1 detik (1000 ms)
    const tunggu = new Promise((resolve) => setTimeout(resolve, 1000));

    const ambil = fetch(url).then((res) => {
      if (!res.ok) throw new Error("Gagal mengambil data");
      return res.json();
    });

    Promise.all([ambil, tunggu])
      .then(([json]) => {
        if (aktif) setData(json);
      })
      .catch((err) => {
        if (aktif) setError(err.message);
      })
      .finally(() => {
        if (aktif) setLoading(false);
      });

    return () => {
      aktif = false;
    };
  }, [url]);

  return { data, loading, error };
}