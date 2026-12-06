
function JSXAttributes() {
  const imageUrl = "https://placehold.co/200x150";
  const website = "https://react.dev";

  return (
    <div>
      <h1 className="heading" id="main-heading">
        JSX Attributes
      </h1>

      {/* Dynamic image source */}
      <img
        src={imageUrl}
        alt="Placeholder profile"
        width="200"
      />

      {/* Link attribute */}
      <p>
        <a href={website} target="_blank" rel="noreferrer">
          Visit React Official Website
        </a>
      </p>

      {/* Inline styles */}
      <h2
        style={{
          color: "blue",
          fontSize: "24px",
          backgroundColor: "lightgray",
          padding: "10px"
        }}
      >
        Inline Styling in JSX
      </h2>

      {/* Boolean attribute */}
      <button disabled>
        Disabled Button
      </button>
    </div>
  );
}

export default JSXAttributes;
