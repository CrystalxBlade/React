
function UserCard({ name, age, job, city }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Job: {job}</p>
      <p>City: {city}</p>
    </div>
  );
}

function PassingProps() {
  return (
    <div>
      <h1>Passing Props</h1>

      <UserCard
        name="Crystal"
        age={24}
        job="Frontend Developer"
        city="Noida"
      />

      <UserCard
        name="Blade"
        age={25}
        job="Backend Developer"
        city="Delhi"
      />

      <UserCard
        name="Knight"
        age={23}
        job="Software Tester"
        city="Mumbai"
      />
    </div>
  );
}

export default PassingProps;
