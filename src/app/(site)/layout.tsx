import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-grid page-shell min-h-screen">
      <Navbar />
      <SmoothScroll>
        <main>{children}</main>
      </SmoothScroll>
    </div>
  );
}
