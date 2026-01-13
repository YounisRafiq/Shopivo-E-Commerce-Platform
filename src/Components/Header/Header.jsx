import React, { useEffect, useState } from "react";
import "./Header.css";

const Header = ({ category, setProgress }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let api = "";
        if (!category) {

          api = "https://fakestoreapi.com/products";
          setProgress(10)

        } else {
          api = `https://fakestoreapi.com/products/category/${category}`;
        }
        setProgress(30);
        const response = await fetch(api);
        setProgress(50);
        const result = await response.json();
        setProgress(70);
        setData(result || []) ;
        setProgress(100);
      } catch (err) {
        console.log("Error fetching data:", err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [category]);
  if (loading) {
    return (
      <div className="wrapper">
        <div className="lds-roller">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    );
  }

  if (!loading && data.length === 0 && category) {
    return (
      <div className="empty-state">
        <h2>No more products 😔</h2>
        <p>Please try another category</p>
      </div>
    );
  }

  return (
    <div className="header">
      <div className="cards" style={{marginTop : '100px'}}>
        {data.map((item) => (
          <div className="card" key={item.id}>
            <h2>
              {item.title.length > 30
                ? item.title.slice(0, 30) + "..."
                : item.title}
            </h2>
            <img src={item.image} alt={item.title} />
            <div className="cat">
              <h4 style={{ color: "grey" }}>{item.category}</h4>
              <h2
                style={{
                  color: "#FC7A1E",
                  fontWeight: 700,
                  fontSize: "1.6vw",
                  marginTop: "10px",
                }}
              >
                {Math.ceil(item.price)}/-
              </h2>
            </div>
            <button id="cart" onClick={() => alert("Item added to cart")}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Header;
