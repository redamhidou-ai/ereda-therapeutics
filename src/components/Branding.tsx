const partnerLogos = [
  {
    name: "Pfizer",
    url: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/71216707-37f2-493d-8cb5-e3e70f26afa5/pfizer-2d22717c-1783632462111.webp",
  },
  {
    name: "Eli Lilly",
    url: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/71216707-37f2-493d-8cb5-e3e70f26afa5/eli-lilly-20363d6c-1783632462510.webp",
  },
  {
    name: "Sanofi",
    url: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/71216707-37f2-493d-8cb5-e3e70f26afa5/sanofi-45fbf3db-1783632462773.webp",
  },
  {
    name: "Johnson & Johnson",
    url: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/71216707-37f2-493d-8cb5-e3e70f26afa5/johnson---johnson-0ffd6abb-1783632463221.webp",
  },
  {
    name: "AstraZeneca",
    url: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/71216707-37f2-493d-8cb5-e3e70f26afa5/astrazeneca-9f243905-1783632462984.webp",
  },
];

const Branding = () => {
  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h1 className="text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl text-gold">EREDA</h1>
          <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
            Quantum Pharmaceutical Solutions
          </p>
        </div>
        <div className="divide-y rounded-lg border">
          <div className="grid grid-cols-2 gap-8 p-8 md:grid-cols-5 md:gap-12">
            {partnerLogos.map((partner) => (
              <div key={partner.name} className="flex items-center justify-center">
                <img
                  alt={partner.name}
                  className="aspect-[2/1] overflow-hidden rounded-lg object-contain object-center"
                  height="70"
                  src={partner.url}
                  width="140"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Branding;
