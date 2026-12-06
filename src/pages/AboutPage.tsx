import { audiences, benefits } from "@/data/content"
import { company } from "@/data/site"
import { ProcessTimeline } from "@/components/home/ProcessTimeline"
import { PageHero } from "@/components/layout/PageHero"
import { PageMeta } from "@/components/seo/PageMeta"
import { Button } from "@/components/ui/Button"
import { Photo } from "@/components/ui/Photo"

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us | Nexcon Precast"
        description="Nexcon Precast is a precast concrete and construction products company focused on quality, reliability, and project-specific solutions."
      />
      <PageHero
        eyebrow="About Us"
        title="Building trust through concrete expertise."
        text={company.introduction}
        image="/catalog/precast/pedestals.jpg"
        images={["/catalog/precast/pedestals.jpg", "/catalog/walls/panel-yard.jpg", "/catalog/precast/column-stubs.jpg"]}
      />
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto grid w-full max-w-[1120px] gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-[2rem] text-ink md:text-[2.5rem]">What the company is prepared to discuss.</h2>
            <div className="mt-6 space-y-4 text-muted">
              <p>
                At Nexcon Precast, we believe that strong foundations create lasting structures.
                Inspired by India's rich architectural heritage and driven by modern construction technology, our vision is to deliver durable, reliable and quality-focused precast concrete solutions.
                We focus on innovation, precision, strength and consistency in every product. Our aim is to support residential, commercial, industrial and infrastructure development with smarter and more efficient construction solutions.
                With a commitment to quality and customer satisfaction, Nexcon Precast strives to build products that stand strong for generations.
              </p>

            </div>
            <ul className="mt-8 flex flex-wrap gap-2">
              {audiences.map((audience) => (
                <li key={audience} className="rounded-full bg-[#ebe4da] px-4 py-2 text-[13px] font-medium text-ink">
                  {audience}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button to="/quote" arrow>
                Request a Quotation
              </Button>
            </div>
          </div>
          <div>
            <Photo
              id="/catalog/walls/panel-yard.jpg"
              alt="Precast compound wall columns and panels stored in the yard."
              className="aspect-[4/5] w-full rounded-sm object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
            <p className="mt-3 text-[12px] text-muted">Casting yard</p>
          </div>
        </div>
      </section>
      <section className="bg-mist py-16">
        <div className="mx-auto grid w-full max-w-[1120px] gap-6 px-5 sm:grid-cols-2 sm:px-8">
          {benefits.map((benefit) => (
            <article key={benefit.number} className="rounded-sm bg-white p-6">
              <p className="text-[13px] font-medium text-teal">{benefit.number}</p>
              <h2 className="mt-3 text-xl text-ink">{benefit.title}</h2>
              <p className="mt-2 text-muted">{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>
      <ProcessTimeline />
    </>
  )
}
