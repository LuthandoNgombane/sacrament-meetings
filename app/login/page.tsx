import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-md space-y-4">
      <h1 className="text-3xl font-bold text-blue-900">Bishopric sign in</h1>
      <LoginForm />
    </section>
  );
}
