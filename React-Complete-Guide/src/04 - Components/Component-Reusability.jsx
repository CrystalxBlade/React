
function UserCard() {
  return (
    <div>
      <h3>Crystal Blade</h3>
      <p>Frontend Developer</p>
    </div>
  );
}

function ComponentReusability() {
  return (
    <div>
      <h1>Reusable Components</h1>

      <UserCard />
      <UserCard />
      <UserCard />
    </div>
  );
}

export default ComponentReusability;
