import { Show, SignOutButton, useAuth } from "@clerk/react-router"
import { useState } from "react";
import { Link } from "react-router";

export default function MainPage() {

  const {getToken} = useAuth();
  const [token, setToken] = useState<string | null>(null);
  async function fetchToken() {
    const token = await getToken(); 
    setToken(token);
    console.log("Token fetched:", token);
  }
  return (

    <main className="auth-page">

          <button onClick={fetchToken}>
            Fetch Token
          </button>
          <pre> Token: {token} </pre>
  
      <Show when="signed-out">
      <nav className="flex gap-4">
          <Link to="/login">Sign in</Link>
          <Link to="/signup">Sign up</Link>
        </nav>
      </Show>
      <Show when="signed-in">
        <SignOutButton redirectUrl="/">
          <button
            type="button"
            className="rounded border border-gray-300 px-4 py-2 hover:bg-gray-100"
          >
            Log out
          </button>
        </SignOutButton>
      </Show>
    </main>
  )
}
