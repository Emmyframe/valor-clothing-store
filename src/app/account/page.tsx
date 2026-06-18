import AnnouncementBar from "@/components/AnnouncementBar";
import AccountAuth from "@/components/AccountAuth";
import AccountForm from "@/components/AccountForm";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getProfile } from "@/app/account/actions";

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string;
    next?: string;
    confirm?: string;
  }>;
}) {
  const { error: authError, next, confirm } = await searchParams;
  const { user, profile, error } = await getProfile();
  const redirectTo = next && next.startsWith("/") ? next : "/";

  if (!user || (user && !user.email_confirmed_at)) {
    return (
      <div className="flex min-h-screen flex-col bg-white">
        <header className="border-b border-stone-200 px-4 py-6 md:px-8">
          <p className="text-center text-lg font-semibold tracking-[0.4em] text-stone-900">
            VALOR
          </p>
        </header>
        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-16 md:px-8">
          {authError && (
            <p className="mb-6 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {decodeURIComponent(authError)}
            </p>
          )}
          {confirm === "pending" && (
            <p className="mb-6 rounded-sm border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              Please confirm your email before accessing the store. Check your
              Gmail inbox for the confirmation link.
            </p>
          )}
          <AccountAuth next={redirectTo} />
        </main>
      </div>
    );
  }

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
        {authError && (
          <p className="mb-6 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {decodeURIComponent(authError)}
          </p>
        )}
        {!profile ? (
          <p className="text-sm text-red-600">
            {error ??
              "Could not load your profile. Check that Supabase is configured and the profiles table exists."}
          </p>
        ) : (
          <AccountForm profile={profile} />
        )}
      </main>
      <Footer />
    </>
  );
}
