import Features from "@/components/ui/Home/Features";
export const dynamic = "force-dynamic";
import GallerySection from "@/components/ui/Home/Gallerysection";
import HeroSection from "@/components/ui/Home/HeroSection";
import Newsletter from "@/components/ui/Home/Newsletter";
import RecentEvents from "@/components/ui/Home/RecentEvents";


const Page = () => {
  return (
    <div>
<HeroSection/>
<Features/>
<RecentEvents/>
<GallerySection/>
<Newsletter/>
    </div>
  );
};

export default Page;