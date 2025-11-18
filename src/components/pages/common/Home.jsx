import ImageCarousel from "../common/Carousel";
import CategoriesSection from "../common/CategoriesSection";

function Home() {
  return (
    <>
      {/* Contenido principal */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <div className="flex flex-col w-full h-1/5">
        </div>
        <div className="flex-grow flex flex-col justify-center items-center">
          <ImageCarousel />
          <CategoriesSection />
        </div>
        <div className="w-full h-10"></div>
      </div>
    </>
  );
}

export default Home;

