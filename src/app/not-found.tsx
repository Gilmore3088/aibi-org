import { Footer, TopBar } from "@/components/TopBar";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <TopBar />
      <main className="wrap flex flex-col items-center gap-6 pt-24 text-center">
        <h1 className="text-[30px] font-bold leading-[1.1] tracking-[-0.03em] md:text-[40px]">Page not found.</h1>
        <p className="text-[19px] text-mute">The address may be mistyped, or the page has moved.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" className="min-h-[52px] px-7 text-[17px]">Go to the home page</ButtonLink>
          <ButtonLink href="/#courses" variant="secondary" className="min-h-[52px] px-7 text-[17px]">Browse courses</ButtonLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
