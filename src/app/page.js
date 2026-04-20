import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Articles from "@/components/Articles"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <div className="overflow-x-hidden">
       <Navbar />
    <main>
     
      <Hero />
      <Features />
      <Articles />
      </main>
      <Footer />
    </div>
  );
}





