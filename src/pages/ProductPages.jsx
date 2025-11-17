import React from "react";
import NavBar from "../components/NavBar";
import { Link } from "react-router-dom";
import products from "../store/products";
import { useSearchParams, useNavigate } from "react-router-dom";
function ProductPages() {
  const [querString, setquerString] = useSearchParams();
  const navigate = useNavigate();
  const sortBy = querString.get("sortBy");
  const order = querString.get("order");

  const sortHandeler = (e) => {
    setquerString({ sortBy: e.target.value });
  };
  const homeHandeler = () => {
    navigate("/", { replace: true });
  };
  return (
    <div>
      <NavBar />
      <button onClick={sortHandeler} value="name">
        SortbyName
      </button>
      <button onClick={sortHandeler} value="price">
        Sortbyprice
      </button>
      <ul>
        {products
          .slice()
          .sort((a, b) => a.sortBy - b.sortBy)
          .map((product) => (
            <li key={product.id}>
              <Link to={`/products/${product.id}`}>
                {product.name} : ${product.price}{" "}
              </Link>
            </li>
          ))}
      </ul>
      <button onClick={homeHandeler}>Go Home</button>
    </div>
  );
}

export default ProductPages;
