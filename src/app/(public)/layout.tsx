import { Footer, GrainOverlay, Navbar } from "@/components/marketing";
import { SkipLink } from "@/components/shell";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <div
      data-theme="luxury-dark"
      className="bg-bg text-ink relative flex min-h-dvh flex-col"
    >
      <GrainOverlay />
      <SkipLink />
      <Navbar />
      <main
        id="konten"
        tabIndex={-1}
        className="relative z-20 flex-1 outline-none"
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
