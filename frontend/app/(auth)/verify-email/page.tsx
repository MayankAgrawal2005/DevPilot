import AuthNavbar from "@/components/auth/AuthNavbar";
import VerifyEmailCard from "@/components/auth/VerifyEmailCard";

export default function VerifyEmailPage() {
  return (
    <>
      <AuthNavbar />

      <main
        className="
          min-h-[calc(100vh-64px)]
          bg-slate-50
          px-4
          py-10
          dark:bg-zinc-950
        "
      >
        <div
          className="
            mx-auto
            flex
            min-h-[calc(100vh-144px)]
            max-w-7xl
            items-center
            justify-center
          "
        >
          <VerifyEmailCard />
        </div>
      </main>
    </>
  );
}