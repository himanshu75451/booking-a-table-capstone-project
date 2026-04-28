import { useRef } from "react";
import saladImage from "@/assets/images/salad-image.avif";
import lemonPastaImage from "@/assets/images/lemon-pasta.avif";
import herbGrilledChicken from "@/assets/images/grilled-chicken.avif";
import lemonTart from "@/assets/images/lemon-tart.avif";
import margheritaPizza from "@/assets/images/margherita-pizza.avif";
import roastedTomatoBasilPizza from "@/assets/images/roasted-tomato-pizza.avif";
import { Link } from "react-router";

const specialFoodCards = [
    {
        name: "Mediterranean Salad",
        description:
            "A refreshing mix of tomatoes, cucumbers, Kalamata olives, and feta cheese, dressed with extra‑virgin olive oil and aromatic herbs.",
        rating: 4,
        image: saladImage,
    },
    {
        name: "Lemon Pasta",
        description:
            "Handcrafted pasta tossed in a creamy lemon sauce with parmesan and black pepper. Light, bright, and full of character.",
        rating: 5,
        image: lemonPastaImage,
    },
    {
        name: "Herb-Grilled Chicken",
        description:
            "Marinated in lemon, rosemary, and garlic. Served with roasted seasonal vegetables.",
        rating: 4.5,
        image: herbGrilledChicken,
    },
    {
        name: "Homemade Lemon Tart",
        description:
            "Our signature dessert: a crisp base, silky lemon cream, and the perfect balance of sweet and tangy.",
        rating: 5,
        image: lemonTart,
    },
    {
        name: "Classic Margherita Pizza",
        description:
            "Simple yet perfect: fresh mozzarella, basil, and our house-made tomato sauce on a crispy crust.",
        rating: 5,
        image: margheritaPizza,
    },
    {
        name: "Roasted Tomato Basil Pizza",
        description:
            "Slow‑roasted tomatoes, fresh basil leaves, mozzarella, and a hint of olive oil on a golden crust.",
        rating: 5,
        image: roastedTomatoBasilPizza,
    },
];

export const Carousel = () => {
    const carouselRef = useRef(null);

    const handlePrev = () => {
        carouselRef.current.scrollBy({
            left: -336,
            behavior: "smooth",
        });
    };

    const handleNext = () => {
        carouselRef.current.scrollBy({
            left: 336,
            behavior: "smooth",
        });
    };

    return (
        <div className="relative w-full group px-14 2xl:px-0">
            <button
                onClick={handlePrev}
                className="btn-carousel left-0 2xl:-translate-x-14"
            >
                &#8592;
            </button>

            <div
                ref={carouselRef}
                className="flex justify-start items-center w-full overflow-hidden gap-4 snap-x snap-mandatory py-4"
            >
                {specialFoodCards.map((card, index) => (
                    <div
                        className="relative shrink-0 snap-center w-full group/card overflow-hidden rounded-md md:basis-1/2 lg:basis-1/4"
                        key={`${card.name}-${index}`}
                    >
                        <img
                            className="h-80 object-cover w-full rounded-md group-hover/card:scale-110 transition-transform duration-300"
                            src={card.image}
                            alt={card.name}
                        />
                        <div className="bg-linear-to-t from-primary-500 from-10% to-transparent to-80% w-full h-full absolute bottom-0 z-10 rounded-md"></div>
                        <h2 className="text-2xl font-display absolute bottom-28 left-4 text-white drop-shadow-md z-20">
                            {card.name}
                        </h2>
                        <p className="absolute bottom-16 left-4 text-white text-sm pr-4 drop-shadow-md line-clamp-2 z-20">
                            {card.description}
                        </p>
                        <Link
                            to={"/booking-form"}
                            className="absolute bottom-4 left-4 bg-accent-500 text-black px-4 py-2 rounded-md font-semibold z-20"
                        >
                            Book now
                        </Link>
                    </div>
                ))}
            </div>

            <button
                onClick={handleNext}
                className="btn-carousel right-0 2xl:translate-x-14"
            >
                &#8594;
            </button>
        </div>
    );
};
