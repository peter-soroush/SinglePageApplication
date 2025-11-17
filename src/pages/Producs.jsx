import React from "react";
import NavBar from "../components/NavBar";
import { useParams } from "react-router-dom";
import products from "../store/products";
import style from "../styles/Products.module.css";

function Producs() {
  const { id } = useParams();
  const usedProduct = products.find((product) => id == product.id);

  return (
    <div>
      <NavBar />
      <h1>Product {usedProduct.name} </h1>
      <h2>${usedProduct.price}</h2>
      <h4>Description: {usedProduct.description}</h4>
      <div className={style.ProsCons}>
        <h4>Pros</h4>
        <ul>
          {usedProduct.pros.map((item, index) => (
            <li key={`pro-${id}-${index}`}>{item}</li>
          ))}
        </ul>

        <h4>Const</h4>
        <ul>
          {usedProduct.cons.map((item, index) => (
            <li key={`pro-${id}-${index}`}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Producs;
