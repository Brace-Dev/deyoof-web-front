import Breadcrumb from "@/components/breadcrumb";
import MyProfile from "@/components/my-profile";

export default function MyAccount() {
  return (
    <div className="py-6 space-y-6 container mx-auto">
      <Breadcrumb
        links={[
          {
            title: "index.home",
            link: "/",
          },
          {
            title: "index.my_account",
          },
        ]}
      />
      <MyProfile />
    </div>
  );
}
