
import { useEffect, useState } from "react";

function User() {
  const [color, setcolor] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((res) => res.json())
      .then((data) => setcolor(data.quotes.slice(0, 10)))
      .catch((err) => console.log("loading error", err));
  }, []);

  return (
    <>
      {color.map((item) => (
        <h1 key={item.id}>{item.quote}</h1>
      ))}
    </>
  );
}

export default User;
