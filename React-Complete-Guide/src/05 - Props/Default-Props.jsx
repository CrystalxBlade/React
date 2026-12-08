
function UserCard({
  name = "Guest",
  age = 18,
  job = "Not specified"
}) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Job: {job}</p>
    </div>
  );
}

function DefaultProps() {
  return (
    <div>
      <h1>Default Props</h1>

      <UserCard
        name="Crystal"
        age={24}
        job="Developer"
      />

      <UserCard />

      <UserCard name="Blade" />
    </div>
  );
}

export default DefaultProps;
