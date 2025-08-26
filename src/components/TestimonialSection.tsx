
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const items = [
  {
    quote: "Desmo transformed our brand completely. The design quality is incredible!",
    author: "Sarah Chen",
    role: "CEO",
    company: "TechFlow",
    image: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/mainline/testimonials/amy-chase.webp",
  },
  {
    quote: "Finally, a design partner that actually understands our business needs.",
    author: "Marcus Weber",
    role: "Founder",
    company: "StartupXYZ",
    image: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/mainline/testimonials/jonas-kotara.webp",
  },
  {
    quote: "The subscription model is perfect for our growing company.",
    author: "Anna Schmidt",
    role: "Marketing Director",
    company: "GrowthCo",
    image: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/mainline/testimonials/kevin-yam.webp",
  },
  {
    quote: "Professional designs delivered on time, every time.",
    author: "David Kim",
    role: "Product Manager",
    company: "InnovateLab",
    image: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/mainline/testimonials/kundo-marta.webp",
  },
  {
    quote: "Desmo helped us scale our design needs without hiring a full team.",
    author: "Lisa Rodriguez",
    role: "CTO",
    company: "ScaleUp",
    image: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/mainline/testimonials/amy-chase.webp",
  },
  {
    quote: "The quality and consistency of their work is outstanding.",
    author: "James Wilson",
    role: "Creative Director",
    company: "BrandWorks",
    image: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/mainline/testimonials/jonas-kotara.webp",
  },
  {
    quote: "Best investment we've made for our brand this year.",
    author: "Emma Thompson",
    role: "Founder",
    company: "EcoStart",
    image: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/mainline/testimonials/kevin-yam.webp",
  },
  {
    quote: "Fast, reliable, and beautiful designs. Highly recommend!",
    author: "Alex Johnson",
    role: "VP of Design",
    company: "DesignFirst",
    image: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/mainline/testimonials/kundo-marta.webp",
  },
];

const TestimonialSection = () => {
  return (
    <section>
      <div>
        <div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="">
              {items.map((testimonial, index) => (
                <CarouselItem
                  key={index}
                  className="grow basis-4/5 md:basis-3/5 lg:basis-[28%] xl:basis-1/4"
                >
                  <Card className="p-0 h-full overflow-hidden border-none bg-muted">
                    <CardContent className="flex h-full flex-col p-0">
                      <img
                        src={testimonial.image}
                        alt={testimonial.author}
                        className="h-[388px] object-cover object-top lg:h-[388px]"
                      />
                      <div className="flex flex-1 flex-col justify-between gap-10 p-6">
                        <blockquote className="text-lg leading-none! font-medium text-primary md:text-xl">
                          {testimonial.quote}
                        </blockquote>
                        <div className="space-y-0.5">
                          <div className="text-sm font-semibold">
                            {testimonial.author}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {testimonial.role}, {testimonial.company}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-8 flex gap-3">
              <CarouselPrevious className="static size-10 translate-x-0 translate-y-0" />
              <CarouselNext className="static size-10 translate-x-0 translate-y-0" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export { TestimonialSection };
