import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const libraryRef = useRef(null);
  const QuantumWalletRef = useRef(null);
  const ycDirectoryRef = useRef(null);
  const weatherappRef = useRef(null);
  const daoMakerRef = useRef(null);

  useGSAP(() => {
    // Animation for the main section
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    // Animations for each app showcase
    const cards = [rydeRef.current, libraryRef.current, ycDirectoryRef.current, weatherappRef.current, daoMakerRef.current, QuantumWalletRef.current];

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={rydeRef} className="first-project-wrapper">
            <div className="image-wrapper ">
              <img src="/images/project1.png" alt="Ryde App Interface"  className="object-cover saturate-100" />
            </div>
            <div className="text-content">
              <h2>
              Real-Time Rides Made Simple with a Powerful, User-Friendly App featuring live location tracking, interactive maps, ride booking, and seamless payment integration.
              </h2>
              <p className="text-white-50 md:text-lg">
              An Uber-style app built with React Native, Expo, React Native Reanimated, and React Native Gesture Handler—featuring real-time location tracking, an interactive map, seamless ride booking, and integrated payments.
              </p>
            </div>
          </div>

          <div className="project-list-wrapper  overflow-hidden ">
            <div className="project  xl:w-full" ref={libraryRef}>
              <div className="image-wrapper  bg-[#fff]">
                <img
                  src="/images/polkaproj.jpg"
                  alt="polkastarter crypto Launchpad"
                
                />
              </div>
              <div className="flex flex-col text-content gap-1">
                <h2>Polkastarter Crypto Launchpad</h2>
                <p className="text-white-50 md:text-lg"> A launchpad built with Next.js, Wagmi, RainbowKit, WalletConnect, and Firebase for a seamless, secure, and user-friendly Web3 experience. </p>
              </div>
             
            </div>

            <div className="project   xl:w-full mt-5" ref={QuantumWalletRef} >
              <div className="image-wrapper  bg-[#fff]">
                <img src="/images/quantumproj.JPG" alt="YC Directory App" />
              </div>
              <div className="flex flex-col text-content gap-1 ">
                <h2>Quantum Wallet App</h2>
                <p className="text-white-50 md:text-lg"> A Quantum Wallet app powered by React Native, Firebase Auth, and hardware-level authentication to deliver secure, effortless, and lightning-fast transactions. </p>
              </div>
             
            </div>
            <div className="project flex flex-col mt-5" ref={weatherappRef} >
             
                <img src="/images/weatherproj.PNG" alt="weather app image" className="object-cover" />
             
              <div className="flex flex-col text-content gap-1 ">
                <h2>Real-Time Weather App</h2>
                <p className="text-white-50 md:text-lg"> Real-Time Weather Made Simple with a Powerful, User-Friendly App featuring live temperature, rainfall tracking, and heat radar updates.</p>
            </div>
             
            </div>
            <div className="project flex flex-col mt-5 " ref={daoMakerRef} >
             
                <img src="/images/daoproject.PNG" alt="weather app image" className="object-cover" />
             
              <div className="flex flex-col text-content gap-1 ">
                <h2>Dao Maker Cypto Launchpad</h2>
                <p className="text-white-50 md:text-lg"> Next-Gen Crypto Launching Made Simple with a Powerful, User-Friendly Platform featuring seamless wallet connection, secure staking, and smooth on-chain transaction handling. </p>
            </div>
             
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
