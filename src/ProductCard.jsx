function ProductCard({ name, price, inStock }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "20px",
      width: "250px",
      textAlign: "center",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
    }}>
      
      <div style={{
        height: "120px",
        backgroundColor: "#eee",
        marginBottom: "15px",
        borderRadius: "8px"
      }}>
      </div>

      <h2>{name}</h2>

      <h3>${price}</h3>

      <span style={{
        padding: "8px 15px",
        borderRadius: "20px",
        color: "white",
        backgroundColor: inStock ? "green" : "red"
      }}>
        {inStock ? "In Stock" : "Out of Stock"}
      </span>

    </div>
  )
}

export default ProductCard
