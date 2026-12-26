
function Home() {

  return (
    <div className="container">

      <div className="profile">

        <img src="/profile.jpg" alt="Profile" />

        <h1>Moiz Ur Rehman</h1>

        <h3>Computer Science Student</h3>

        <p>
          Hello! I am a Computer Science student.
          I am learning Web Development and React.
          I enjoy creating websites and learning new technologies.
        </p>

      </div>

      <div className="section">

        <h2>Education</h2>

        <p>BS Computer Science</p>

        <p>Sindh Agriculture University Tandojam</p>

      </div>

      <div className="section">

        <h2>My Skills</h2>

        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React JS</li>
        </ul>

      </div>

      <div className="section">

        <h2>My Hobbies</h2>

        <p>Coding, Reading and Learning Technology</p>

      </div>

    </div>
  );
}

export default Home;
