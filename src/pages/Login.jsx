import React from "react";

const Login = () => {
  return (
    <section className="placeholder-page">
      <h1>Login</h1>
      <p>Access your orders, saved addresses, and monthly subscriptions.</p>
      <form className="login-form" onSubmit={(event) => event.preventDefault()}>
        <input type="email" placeholder="Email address" />
        <input type="password" placeholder="Password" />
        <button type="submit" className="fk-buy-btn login-submit">
          Secure Login
        </button>
      </form>
    </section>
  );
};

export default Login;
