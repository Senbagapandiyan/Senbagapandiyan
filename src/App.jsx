export default function App() {
  return (
    <main className="page">
      <section className="login-card" aria-label="Login form">
        <h1>Welcome Back</h1>
        <p className="subtitle">Sign in to continue</p>

        <form className="login-form">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" required />

          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" placeholder="••••••••" required />

          <div className="row">
            <label className="remember">
              <input type="checkbox" name="remember" /> Remember me
            </label>
            <a href="#" className="forgot-link">
              Forgot password?
            </a>
          </div>

          <button type="submit">Login</button>
        </form>
      </section>
    </main>
  )
}
