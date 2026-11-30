import { Show, SignOutButton } from "@clerk/react-router"
import { Link } from "react-router";

export default function MainPage() {
  return (
    <main className="auth-page">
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
