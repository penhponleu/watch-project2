import "./index.css";

function App() {
  return (
    <div className="container">
      <div className="watch">
        {/* Product Image */}
        <div className="watch-image">
          <img src="/images.jfif" alt="Rolex Submariner Watch" />
        </div>

        {/* Product Information */}
        <div className="watch-info">
          <div className="watch-header">
            <h1>Rolex Montre Submariner Acier</h1>

            <div className="rating">
              <span className="star">★</span>
              <strong>4.9</strong>
              <span className="reviews">(2k)</span>
            </div>
          </div>

          <p className="description">
            Submariner, 40mm, Platinum, Reference 2785023
          </p>

          {/* Price and Button */}
          <div className="watch-footer">
            <h2>$120.99</h2>
            <button>Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

{
  /* <h1>Welcom My first React App</h1>
      <p>this is My sample text for test react</p>
      <button>Get Start </button>
      <h2>fronetend development</h2>
      <p>I am learning about React</p> */
}
//     {/* </div> */}
//   );
// }
// export default App;
