import AnnouncementBar from "@/components/AnnouncementBar";
import AccountAuth from "@/components/AccountAuth";
import AccountForm from "@/components/AccountForm";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getProfile } from "@/app/account/actions";

export default async function AccountPage() {
  const { user, profile, error } = await getProfile();

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
        {!user ? (
          <AccountAuth />
        ) : !profile ? (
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
