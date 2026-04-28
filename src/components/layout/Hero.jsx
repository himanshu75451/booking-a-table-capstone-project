import { Link } from "react-router";
import defaultHeroImage from "@/assets/images/hero.avif";

export const Hero = ({
    title = "Mediterranean Flavors with a Homemade Touch",
    description = "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quaerat optio, provident sed reprehenderit officiis aliquid exercitationem tempora temporibus numquam est, illo libero amet, asperiores sequi aut. Hic autem sint suscipit?",
    image = defaultHeroImage,
    imageAlt = "Delicious Mediterranean Food",
    buttonText = "Book a table",
    buttonLink = "/booking-form",
    showButton = true
}) => {
    return (
        <section className="flex py-20 bg-primary-500 px-5 relative">
            <div className="flex flex-col lg:flex-row justify-between items-center max-w-content m-auto gap-20">
                <div className="flex flex-col gap-5">
                    <h1 className="text-6xl lg:text-8xl font-display">
                        {title}
                    </h1>
                    <p className="text-lg">
                        {description}
                    </p>
                    {showButton && (
                        <Link to={buttonLink} className="bg-accent-500 w-28 h-28 absolute bottom-0 left-0 right-0 translate-y-1/2 mx-auto rounded-full uppercase flex justify-center items-center text-center px-4 py-2 cursor-pointer font-medium" viewTransition>
                            {buttonText}
                        </Link>
                    )}
                </div>
                <div className="w-1/2 flex justify-end">
                    <img
                        className="object-cover rounded-lg w-fit h-160 md:object-contain"
                        src={image}
                        alt={imageAlt}
                    />
                </div>
            </div>
        </section>
    );
};
