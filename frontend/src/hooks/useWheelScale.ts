import { useEffect, useState } from "react";

// Max grootte van het rad in react-custom-roulette (80vw, max 445px)
const WHEEL_MAX_SIZE = 445;
// Ruimte voor titel, tekst, knop en padding van de kaart (in px)
const RESERVED_HEIGHT = 350;
const MIN_SCALE = 0.4;

const calculate = () => {
  const baseSize = Math.min(WHEEL_MAX_SIZE, window.innerWidth * 0.8);
  const available = window.innerHeight - RESERVED_HEIGHT;
  const scale = Math.max(MIN_SCALE, Math.min(1, available / baseSize));
  return { scale, size: baseSize * scale };
};

// Schaalt het rad mee met de hoogte van het venster (ook bij zoomen),
// zodat de knop onder het rad altijd zichtbaar blijft.
export function useWheelScale() {
  const [wheel, setWheel] = useState(calculate);

  useEffect(() => {
    const onResize = () => setWheel(calculate());
    window.addEventListener("resize", onResize); // zoomen triggert ook resize
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return wheel;
}
