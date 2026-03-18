import { useState, useEffect } from "react";

export default function Count() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev === 10) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);

    return () =>
       clearInterval(interval);
  }, []);

  return <h1 className="text-3xl text-center mt-10">{count}</h1>;
}
