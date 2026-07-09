import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const solutions = [
  {
    title: "Meningitis",
    description: "Our quantum-powered platform has identified novel active principles to combat meningitis with unprecedented efficacy.",
  },
  {
    title: "Cancer",
    description: "EREDA's intelligent algorithms have uncovered groundbreaking compounds that target cancer cells with precision, minimizing side effects.",
  },
  {
    title: "Intestinal Diseases",
    description: "We are developing next-generation treatments for a range of intestinal diseases, thanks to our unique quantum simulation capabilities.",
  },
];

const Solutions = () => {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
              Quantum-Powered Discoveries
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Intelligent Active Principles</h2>
            <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
              EREDA's cutting-edge technology accelerates the discovery of life-saving treatments for the world's most
              complex diseases.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
          {solutions.map((solution) => (
            <Card key={solution.title}>
              <CardHeader>
                <CardTitle>{solution.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{solution.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;
