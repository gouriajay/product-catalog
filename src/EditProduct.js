import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditProduct() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    quantity: ""
  });

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    const res = await fetch(`https://worksheet-catalogue.mashupstack.com/products/${id}`);
    const data = await res.json();
    setProduct(data);
  };

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch(`https://worksheet-catalogue.mashupstack.com/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(product)
    });

    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input name="name" value={product.name} onChange={handleChange} />
      <input name="price" value={product.price} onChange={handleChange} />
      <input name="category" value={product.category} onChange={handleChange} />
      <input name="quantity" value={product.quantity} onChange={handleChange} />

      <button>Update Product</button>

    </form>
  );
}

export default EditProduct;