import { Button } from "@/components/ui/button";

const Pricing = () => {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">Premium Access Subscription</h2>
          <p className="mx-auto max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
            Unlock the full power of EREDA's quantum pharmaceutical platform.
          </p>
        </div>
        <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center">
          <div className="inline-flex items-center justify-center rounded-md bg-white p-6 shadow-sm dark:bg-gray-950">
            <div className="space-y-1">
              <p className="text-5xl font-bold">200 000 €</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">/ mois</p>
            </div>
          </div>
        </div>
        <Button className="mx-auto">Contact Sales</Button>
      </div>
    </section>
  );
};

export default Pricing;
