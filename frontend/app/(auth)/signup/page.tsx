import AuthNavbar from "@/components/auth/AuthNavbar";
import SignupForm from "@/components/forms/SignupForm";

export default function SignupPage() {
  return (
    <>
      <AuthNavbar />

      <main
        className="
          min-h-[calc(100vh-64px)]
          flex
          items-center
          justify-center
          bg-slate-50
          px-4
          py-10
          dark:bg-zinc-950
        "
      >
        <SignupForm />
      </main>
    </>
  );
}