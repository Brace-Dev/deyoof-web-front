import Breadcrumb from "@/components/breadcrumb";
import MyBalanceComponent from "@/components/my-balance";

export default function MyBalance() {
  return (
    <div className="py-6 space-y-6 container mx-auto sm:px-0 px-4">
      <Breadcrumb
        links={[
          {
            title: "index.home",
            link: "/",
          },
          {
            title: "index.my_balance",
          },
        ]}
      />
      <MyBalanceComponent />
    </div>
  );
}
