function About() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="page">
      <h1>This Is the About Page</h1>

      {user && (
        <>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Age:</strong> {user.age}</p>
        </>
      )}
    </div>
  );
}

export default About;