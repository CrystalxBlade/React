
function UserCard({ name, age, city }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>

      {city && <p>City: {city}</p>}
    </div>
  );
}

function OptionalProps() {
  return (
    <div>
      <h1>Optional Props</h1>

      <UserCard
        name="Crystal"
        age={24}
        city="Noida"
      />

      <UserCard
        name="Blade"
        age={25}
      />

      <UserCard
        name="Knight"
        age={23}
        city="Delhi"
      />
    </div>
  );
}

export default OptionalProps;
