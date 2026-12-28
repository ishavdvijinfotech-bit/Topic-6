import { useOutletContext } from "react-router-dom";

function ProductReviews() {
  const { product } = useOutletContext();

  const reviews = [
    {
      id: 1,
      name: "Rahul",
      comment: "Excellent product!",
      rating: 5,
    },
    {
      id: 2,
      name: "Priya",
      comment: "Good quality and value.",
      rating: 4,
    },
    {
      id: 3,
      name: "Amit",
      comment: "Very useful product.",
      rating: 5,
    },
  ];

  return (
    <div>
      <h3>{product.name} Reviews</h3>

      {reviews.map((review) => (
        <div className="border rounded p-3 mb-3" key={review.id}>
          <h5>{review.name}</h5>
          <p>{review.comment}</p>
          <p>Rating: {"⭐".repeat(review.rating)}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductReviews;