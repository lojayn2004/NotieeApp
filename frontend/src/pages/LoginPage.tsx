import { SignIn } from "@clerk/react-router";


export default function LoginPage() {
  return (
    <main className="auth-page">
      <SignIn routing="path" path="/login" />
    </main>
  )
}
