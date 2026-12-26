
function Contact() {

  return (
    <div className="container">

      <h1>Contact Me</h1>

      <div className="section">

        <h2>My Information</h2>

        <p>Email: moiz@example.com</p>

        <p>Phone: 0300-1234567</p>

        <p>Location: Hyderabad, Pakistan</p>

      </div>

      <div className="section">

        <h2>Send Me a Message</h2>

        <form>

          <input
            type="text"
            placeholder="Enter Your Name"
          />

          <input
            type="email"
            placeholder="Enter Your Email"
          />

          <textarea
            placeholder="Enter Your Message"
          ></textarea>

          <button type="submit">Submit</button>

        </form>

      </div>

    </div>
  );
}

export default Contact;
