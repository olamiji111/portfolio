import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

import { counterItems } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const AnimatedCounter = () => {
  const counterRef = useRef(null);
  const countersRef = useRef([]);

  useGSAP(() => {
    countersRef.current.forEach((counter, index) => {
      const numberElement = counter.querySelector(".counter-number");
      const item = counterItems[index];

      // Set initial value to 0
      gsap.set(numberElement, { innerText: "0" });

      // Create the counting animation
      gsap.to(numberElement, {
        innerText: item.value,
        duration: 2.5,
        ease: "power2.out",
        snap: { innerText: 1 }, // Ensures whole numbers
        scrollTrigger: {
          trigger: "#counter",
          start: "top center",
        },
        // Add the suffix after counting is complete
        onComplete: () => {
          numberElement.textContent = `${item.value}${item.suffix}`;
        },
      });
    }, counterRef);
  }, []);

  return (
    <div id="counter" ref={counterRef} className="padding-x-lg lg:mt-0 mt-32 md:mt-46">
      <div className="mx-auto grid-4-cols">
        {counterItems.map((item, index) => (
          <div
            key={index}
            ref={(el) => el && (countersRef.current[index] = el)}
            className=" border bg-gradient-to-r border-[var(--color-primary-200)]/15 via-[var(--color-primary-400)]/5 from-[var(--color-primary-500)]/10  dto-[var(--color-primary-500)]/0 rounded-xl p-[0.3rem]  flex flex-col justify-center"
          >
             <div
                        className="
                        relative w-full rounded-[0.6rem] bg-gradient-to-r p-3.5
                        from-[var(--color-primary-500)]/10 via-[var(--color-primary-400)]/5  to-[var(--color-primary-500)]/0
                  
                      "
            >
              <div className="counter-number text-white-50 text-5xl font-bold mb-2">
                0 {item.suffix}
              </div>
            <div className="text-white-50 text-lg">{item.label}</div>
          </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedCounter;
