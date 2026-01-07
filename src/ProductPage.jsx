// ProductPage.jsx (React Frontend)
import React from "react";
import "./ProductPage.css";

const products = [
  {
    id: 1,
    name: "Smart watch",
    price: 10000, // in paise (₹99.99)
    image:
      "https://images.unsplash.com/photo-1617043983671-adaadcaa2460?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c21hcnQlMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 2,
    name: "Drone Camera",
    price: 30000, // in paise (₹199.99)
    image:
      "https://media.istockphoto.com/id/680040480/photo/quadrocopter-drone-isolated-on-white-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=37DKnI0p_XkA7GmvC5FuMknd5hBEonQ4bwwsNYwa0Tk=",
  },
];

export default function ProductPage() {
  const handleBuy = async (product) => {
    try {
      const res = await fetch("http://localhost:5000/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount: product.price }),
      });

      const data = await res.json();

      if (!data.id) {
        alert("Failed to create order.");
        return;
      }

      const options = {
        key: "rzp_test_s7M1FzeMUPCjyg",
        amount: data.amount,
        currency: data.currency,
        name: "Akash Shop",
        description: product.name,
        order_id: data.id,
        handler: async function (response) {
          try {
            const verifyRes = await fetch("http://localhost:5000/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(response),
            });

            const verifyData = await verifyRes.json();

            alert(
              verifyData.status === "success"
                ? "✅ Payment Successful!"
                : "❌ Payment Verification Failed."
            );
          } catch (err) {
            console.error("❌ Error verifying payment:", err);
            alert("Something went wrong while verifying payment.");
          }
        },
        prefill: {
          name: "Customer",
          email: "customer@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response) {
        alert("❌ Payment failed.");
        console.error(response.error);
      });

      rzp.open();
    } catch (err) {
      console.error("❌ Error creating order:", err);
      alert("Something went wrong while creating the order.");
    }
  };

  return (
    <div className="page-container">
      <h1 className="title">Our Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
            <h2 className="product-name">{product.name}</h2>
            <p className="product-price">₹{(product.price / 100).toFixed(2)}</p>
            <button className="buy-button" onClick={() => handleBuy(product)}>
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
