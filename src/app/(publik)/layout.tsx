import { Footer, Navbar } from "@/components/marketing";
import { SkipLink } from "@/components/shell";

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="bg-bg flex min-h-dvh flex-col">
      <SkipLink />
      <Navbar />
      <main id="konten" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}
