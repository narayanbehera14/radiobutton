import { useState } from "react";

function SignUp(props) {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [EmailAddress, setEmailAddress] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!fullName || !phoneNumber || !EmailAddress) {
      alert("Please fill all fields and enter a valid email address!");
      return;
    }
    props.handleSubmit({ fullName, phoneNumber, EmailAddress });
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h2>Enter Full Name</h2>
        <input
          type="text"
          id="fullName"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <h2>Email ID</h2>
        <input
          type="email"
          id="emailAddress"
          value={EmailAddress}
          onChange={(e) => setEmailAddress(e.target.value)}
        />

        <h2>Phone Number</h2>
        <input
          type="text"
          id="phoneNumber"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />

        <button type="submit">Save Record</button>
      </form>
    </>
  );
}

export default SignUp;
