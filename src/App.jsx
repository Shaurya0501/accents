import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const languages = ["English", "Tamil"];

export default function App() {
  const [inputLang, setInputLang] = useState("English");
  const [outputLang, setOutputLang] = useState("Tamil");
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");

  const containerRef = useRef(null);

  const handleTranslate = () => {
    setOutputText(`[${outputLang}] ${inputText}`);
  };

  const handleSpeak = () => {
    const utterance = new SpeechSynthesisUtterance(outputText);
    utterance.lang = outputLang;
    speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    // Animate images on scroll
    gsap.utils.toArray(".scroll-img").forEach((img, i) => {
      gsap.fromTo(
        img,
        { x: 200, opacity: 0, scale: 0.8 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: img,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Intro animation for container
    gsap.fromTo(
      containerRef.current,
      { x: -50, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  return (
    <div className="flex min-h-screen bg-gradient-to-r from-gray-800 via-gray-500 to-blue-500">
      {/* Fixed Translator Container (Left Side) */}
       <video
    autoPlay
    loop
    muted
    playsInline
    className="fixed top-0 left-0 w-full h-full object-cover -z-10"
  >
    <source src="/vid.mp4" type="video/mp4" />
  </video>
      <div
        ref={containerRef}
        className="sticky top-10 left-0 h-fit w-1/3 p-6 bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg m-6"
      >
        <h1 className="text-5xl font-extrabold italic mb-4 text-gray-800">
          Accents
        </h1>

        {/* Language selectors */}
        <div className="flex gap-4 mb-4">
          <select
            value={inputLang}
            onChange={(e) => setInputLang(e.target.value)}
            className="p-2 border rounded"
          >
            {languages.map((lang) => (
              <option key={lang}>{lang}</option>
            ))}
          </select>

          <select
            value={outputLang}
            onChange={(e) => setOutputLang(e.target.value)}
            className="p-2 border rounded"
          >
            {languages.map((lang) => (
              <option key={lang}>{lang}</option>
            ))}
          </select>
        </div>

        {/* Input box */}
        <textarea
          className="w-full p-3 border rounded mb-3"
          rows="4"
          placeholder={`Type in ${inputLang}...`}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />

        <button
          onClick={handleTranslate}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Translate
        </button>

        {/* Output */}
        {outputText && (
          <div className="mt-4 p-3 border rounded bg-gray-100">
            <p className="font-semibold mb-2">Output:</p>
            <p>{outputText}</p>
            <button
              onClick={handleSpeak}
              className="mt-2 px-3 py-1 bg-green-600 text-white rounded"
            >
              🔊 Speak
            </button>
          </div>
        )}
      </div>

      {/* Scrollable Image Section (Right Side) */}
      <div className="flex-1 space-y-12 py-12 pr-6">
  {/* Card 1 */}
  <img
    src="https://i.pinimg.com/originals/67/3c/e9/673ce98f0f321d636148fa80daa3ebf8.gif"
    alt="forest"
    className="scroll-img mx-auto rounded-2xl shadow-xl"
  />
  {/* Card 2 */}
  <img
    src="https://i.pinimg.com/1200x/06/ff/ed/06ffed0e3318ac2c9a966826c89975c0.jpg"
    alt="city"
    className="scroll-img mx-auto rounded-2xl shadow-xl"
  />
  {/* Card 3 */}
  <img
    src="https://i.pinimg.com/1200x/80/0e/69/800e6926fd892bb0854a116b4749e744.jpg"
    alt="mountains"
    className="scroll-img mx-auto rounded-2xl shadow-xl"
  />
  {/* Card 4 */}
  <img
    src="https://i.pinimg.com/736x/1b/68/3b/1b683bee7f33646129d0cc2dd13fc5e9.jpg"
    alt="ocean"
    className="scroll-img mx-auto rounded-2xl shadow-xl"
  />
  {/* Card 5 */}
  <img
    src="https://i.pinimg.com/736x/4c/a8/63/4ca86393c81d2f806cf2c84175585346.jpg"
    alt="desert"
    className="scroll-img mx-auto rounded-2xl shadow-xl"
  />
  {/* Card 6 */}
  <img
    src="https://i.pinimg.com/originals/7c/1d/ab/7c1dab157f34e603487b5d0b057da448.gif"
    alt="river"
    className="scroll-img mx-auto rounded-2xl shadow-xl"/>
</div>

</div>
  );
}
