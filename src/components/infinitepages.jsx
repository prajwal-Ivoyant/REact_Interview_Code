import axios from "axios";
import { useEffect, useState } from "react";
import { Card, Flex } from "antd";
import Navbar from "./Navbar"; 

function ProductCard({ item }) {
  return (
    <Card
      hoverable
      style={{ width: 250 }}
      cover={<img alt={item.title} src={item.thumbnail} />}
    >
      <p><strong>{item.title}</strong></p>
      <p>{item.description.slice(0, 50)}...</p>
    </Card>
  );
}

const PAGE_SIZE = 12;

function Infinitepages() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products?limit=500")
      .then((res) => {
        setData(res.data.products);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const totalProducts = data.length;
  const noOfPages = Math.ceil(totalProducts / PAGE_SIZE);
  console.log('totalProducts',totalProducts)

  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  const currentData = data.slice(start, end);

console.log('noOfPages',noOfPages,'start',start,'end',end)

  return (
    <>
     <Navbar />
      {!data.length ? (
        <h1>No products yet</h1>
      ) : (
        <>
     
          <Flex gap="small" style={{ padding: "10px", flexWrap: "wrap" }}>
            {[...Array(noOfPages).keys()].map((n) => (
              <span
                key={n}
                onClick={() => setPage(n + 1)}
                style={{
                  padding: "5px 10px",
                  border: "1px solid black",
                  cursor: "pointer",
                  backgroundColor: page === n + 1 ? "black" : "white",
                  color: page === n + 1 ? "white" : "black",
                }}
              >
                {n + 1}
              </span>
            ))}
          </Flex>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "15px",
              padding: "20px",
            }}
          >
            {currentData.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default Infinitepages;