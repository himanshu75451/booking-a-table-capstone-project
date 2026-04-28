import { Carousel } from "@/components/ui/Carousel";
import locationImage from "@/assets/images/location.avif";
import { Hero } from "@/components/layout/Hero";

export const Home = () => {
    return (
        <>
            <Hero />
            <main>
                <img
                    className="object-cover w-full h-140"
                    src={locationImage}
                    alt=""
                />
                <div className="flex flex-col items-center gap-4 mx-auto w-full max-w-content my-30 px-5">
                    <h2 className="text-6xl font-display">
                        This week's specials
                    </h2>

                    <section className="flex justify-center items-center">
                        <Carousel />
                    </section>
                </div>
            </main>
        </>
    );
};
