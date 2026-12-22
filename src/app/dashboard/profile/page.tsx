"use client";

import { toast } from "sonner";
import BusinessForm from "@/components/dashboard/business-form";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/upload";

const field = "mt-1 h-11 w-full rounded-lg border border-line px-3";

const ProfilePage = () => {
  const { data: session, isPending } = authClient.useSession();
  if (isPending) return <p className="p-20 text-center">Loading...</p>;
  if (!session) return <p className="p-20 text-center">Please log in to see your profile.</p>;
  const { user } = session;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    let image = String(form.get("image"));
    const file = form.get("file") as File;
    if (file && file.size > 0) {
      try {
        image = await uploadImage(file);
      } catch (error) {
        return toast.error((error as Error).message);
      }
    }
    const { error } = await authClient.updateUser({
      name: String(form.get("name")), phone: String(form.get("phone")),
      address: String(form.get("address")), image,
    });
    if (error) return toast.error(error.message);
    toast.success("Profile saved");
  };

  return (
    <>
    <form onSubmit={handleSubmit} className="mx-auto my-10 max-w-md space-y-4 rounded-2xl border border-line p-6">
      <h1 className="text-3xl font-bold">Profile</h1>
      <p className="text-muted">{user.email}</p>
      <label className="block">Name<input name="name" required defaultValue={user.name} className={field} /></label>
      <label className="block">Phone<input name="phone" defaultValue={user.phone ?? ""} className={field} /></label>
      <label className="block">Address<input name="address" defaultValue={user.address ?? ""} className={field} /></label>
      <label className="block">Profile image link<input name="image" type="url" defaultValue={user.image ?? ""} className={field} /></label>
      <label className="block">Or upload a new image<input name="file" type="file" accept="image/*" className="mt-1 block w-full" /></label>
      <Button type="submit" className="w-full">Save profile</Button>
    </form>
    {user.role === "seller" && (user as { sellerStatus?: string }).sellerStatus === "approved" && <BusinessForm />}
    </>
  );
};

export default ProfilePage;
