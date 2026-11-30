import { SignUp } from "@clerk/react-router"

export default function RegisterPage() {
  return (
    <main className="auth-page">
      <SignUp routing="path" path="/signup" />
    </main>
  )
}
