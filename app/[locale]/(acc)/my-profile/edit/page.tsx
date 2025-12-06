import Breadcrumb from "@/components/breadcrumb";
import ProfileForm from "@/components/my-profile/profile-form";

export default function EditProfile() {
  return (
    <div className="py-6 space-y-6 container mx-auto sm:px-0 px-4">
      <Breadcrumb
        title="index.edit_profile"
        links={[
          {
            title: "index.home",
            link: "/",
          },
          {
            title: "index.my_account",
            link: "/my-profile",
          },
          {
            title: "index.edit_profile",
          },
        ]}
      />
      <ProfileForm />
    </div>
  );
}
