"use client";

import { useActionState, useState } from "react";
import { deleteAccount, signOut, updateProfile } from "@/app/account/actions";
import type { Profile } from "@/types/profile";

type AccountFormProps = {
  profile: Profile;
};

export default function AccountForm({ profile }: AccountFormProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const [updateState, updateAction, updatePending] = useActionState(
    async (_prev: { error?: string; success?: string } | null, formData: FormData) => {
      return (
        (await updateProfile({
          full_name: String(formData.get("full_name") ?? ""),
          phone: String(formData.get("phone") ?? ""),
          address_line1: String(formData.get("address_line1") ?? ""),
          address_line2: String(formData.get("address_line2") ?? ""),
          city: String(formData.get("city") ?? ""),
          state: String(formData.get("state") ?? ""),
          postal_code: String(formData.get("postal_code") ?? ""),
          country: String(formData.get("country") ?? ""),
        })) ?? null
      );
    },
    null,
  );

  const [deleteState, deleteAction, deletePending] = useActionState(
    async () => (await deleteAccount()) ?? null,
    null,
  );

  return (
    <div className="space-y-12">
      <section>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.35em] text-stone-500">
              Profile
            </p>
            <h1 className="mt-3 text-2xl font-light tracking-tight text-stone-900 md:text-4xl">
              Your Account
            </h1>
            <p className="mt-2 text-sm text-stone-500">{profile.email}</p>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              className="text-xs font-medium uppercase tracking-[0.2em] text-stone-600 transition-colors hover:text-stone-900"
            >
              Sign out
            </button>
          </form>
        </div>

        <form action={updateAction} className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="full_name"
              className="text-xs font-medium uppercase tracking-[0.15em] text-stone-600"
            >
              Full name
            </label>
            <input
              id="full_name"
              name="full_name"
              defaultValue={profile.full_name ?? ""}
              className="mt-2 w-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="text-xs font-medium uppercase tracking-[0.15em] text-stone-600"
            >
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              defaultValue={profile.phone ?? ""}
              className="mt-2 w-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
            />
          </div>

          <div>
            <label
              htmlFor="country"
              className="text-xs font-medium uppercase tracking-[0.15em] text-stone-600"
            >
              Country
            </label>
            <input
              id="country"
              name="country"
              defaultValue={profile.country ?? "United States"}
              className="mt-2 w-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="address_line1"
              className="text-xs font-medium uppercase tracking-[0.15em] text-stone-600"
            >
              Address line 1
            </label>
            <input
              id="address_line1"
              name="address_line1"
              defaultValue={profile.address_line1 ?? ""}
              className="mt-2 w-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="address_line2"
              className="text-xs font-medium uppercase tracking-[0.15em] text-stone-600"
            >
              Address line 2
            </label>
            <input
              id="address_line2"
              name="address_line2"
              defaultValue={profile.address_line2 ?? ""}
              className="mt-2 w-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
            />
          </div>

          <div>
            <label
              htmlFor="city"
              className="text-xs font-medium uppercase tracking-[0.15em] text-stone-600"
            >
              City
            </label>
            <input
              id="city"
              name="city"
              defaultValue={profile.city ?? ""}
              className="mt-2 w-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
            />
          </div>

          <div>
            <label
              htmlFor="state"
              className="text-xs font-medium uppercase tracking-[0.15em] text-stone-600"
            >
              State / Region
            </label>
            <input
              id="state"
              name="state"
              defaultValue={profile.state ?? ""}
              className="mt-2 w-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
            />
          </div>

          <div>
            <label
              htmlFor="postal_code"
              className="text-xs font-medium uppercase tracking-[0.15em] text-stone-600"
            >
              Postal code
            </label>
            <input
              id="postal_code"
              name="postal_code"
              defaultValue={profile.postal_code ?? ""}
              className="mt-2 w-full border border-stone-300 px-4 py-2.5 text-sm outline-none focus:border-stone-900"
            />
          </div>

          {updateState?.error && (
            <p className="sm:col-span-2 text-sm text-red-600" role="alert">
              {updateState.error}
            </p>
          )}
          {updateState?.success && (
            <p className="sm:col-span-2 text-sm text-green-700" role="status">
              {updateState.success}
            </p>
          )}

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={updatePending}
              className="bg-stone-900 px-8 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-stone-700 disabled:opacity-60"
            >
              {updatePending ? "Saving…" : "Save profile"}
            </button>
          </div>
        </form>
      </section>

      <section className="border-t border-stone-200 pt-10">
        <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-stone-900">
          Delete account
        </h2>
        <p className="mt-2 max-w-lg text-sm text-stone-500">
          Permanently remove your account and profile. This action cannot be
          undone.
        </p>

        {!showDeleteConfirm ? (
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="mt-4 border border-red-300 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-red-700 transition-colors hover:bg-red-50"
          >
            Delete my account
          </button>
        ) : (
          <form action={deleteAction} className="mt-4 space-y-3">
            <p className="text-sm text-red-700">
              Are you sure? All profile data will be permanently deleted.
            </p>
            {deleteState?.error && (
              <p className="text-sm text-red-600" role="alert">
                {deleteState.error}
              </p>
            )}
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={deletePending}
                className="bg-red-700 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-red-800 disabled:opacity-60"
              >
                {deletePending ? "Deleting…" : "Yes, delete account"}
              </button>
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="border border-stone-300 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-stone-700"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
