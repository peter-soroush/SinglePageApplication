import React from "react";
import NavBar from "../components/NavBar";
import { Link } from "react-router-dom";
import products from "../store/products";
function ProductPages() {
  return (
    <div>
      <NavBar />
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>
              {product.id}: {product.name}{" "}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductPages;
