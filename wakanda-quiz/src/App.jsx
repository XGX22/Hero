import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import { Suspense, useRef, useState } from "react";

function PulsingKnot() {
  const meshRef = useRef();
  useFrame(({ clock }) => {
    const scale = 1 + 0.3 * Math.sin(clock.getElapsedTime() * 2);
    if (meshRef.current) meshRef.current.scale.set(scale, scale, scale);
  });
  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[1, 0.3, 128, 32]} />
      <meshStandardMaterial color="hotpink" />
    </mesh>
  );
}

function Quiz() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const questions = [
    { q: "Apa ibu kota Wakanda?", a: ["Birnin Zana", "Asgard", "Metropolis"], correct: 0 },
    { q: "Siapa Black Panther pertama?", a: ["T'Challa", "Bashenga", "Killmonger"], correct: 1 }
  ];

  const handleAnswer = (i) => {
    if (i === questions[step].correct) setScore(score + 1);
    setStep(step + 1);
  };

  if (step >= questions.length) return <p className="text-xl">Skor akhir: {score}</p>;

  return (
    <div className="p-4">
      <h2 className="text-lg mb-2">{questions[step].q}</h2>
      <div className="flex flex-col gap-2">
        {questions[step].a.map((ans, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleAnswer(i)}
            className="px-3 py-2 bg-gray-700 hover:bg-gray-500 rounded"
          >
            {ans}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-4"
      >
        Wakanda Forever Quiz
      </motion.h1>
      <div className="w-full h-1/2">
        <Canvas className="w-full h-full">
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Suspense fallback={null}>
            <PulsingKnot />
          </Suspense>
          <OrbitControls enablePan={false} enableZoom={false} />
        </Canvas>
      </div>
      <Quiz />
    </div>
  );
}