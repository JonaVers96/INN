import { useState } from "react";
import { Wheel } from "react-custom-roulette-r19";
import { useTranslation } from "react-i18next";
import { useWheelScale } from "../hooks/useWheelScale";
import Confetti from "react-confetti";

interface ChildrenWheelOverlayProps {
  isOpen: boolean;
  predeterminedChildrenIndex: number;
  onChildrenAssigned: () => void;
}

const CHILD_ICON_COLOR = "#1e293b"; // slate-800: strak contrast op geel, koraal en teal

// Neutraal, professioneel silhouet-icoon (24x24 viewBox)
const ChildSilhouetteSvg = ({ className = "w-14 h-14" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="5.5" r="3" />
    <path d="M16.5 11.5c0-1.38-1.12-2.5-2.5-2.5h-4c-1.38 0-2.5 1.12-2.5 2.5v4.5h2v5h5v-5h2v-4.5z" />
  </svg>
);

// Genereert een strakke SVG data-URI voor op het rad
const createChildrenIconURI = (count: number): string => {
  if (count === 0) {
    const zeroSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60" viewBox="0 0 120 60">
      <text x="60" y="40" font-size="30" font-family="Montserrat, sans-serif" font-weight="800" text-anchor="middle" fill="${CHILD_ICON_COLOR}">0</text>
    </svg>`;
    return `data:image/svg+xml,${encodeURIComponent(zeroSvg)}`;
  }

  const iconSize = 28;
  const gap = 4;
  const totalWidth = count * iconSize + (count - 1) * gap;
  const startX = (120 - totalWidth) / 2;
  const startY = (60 - iconSize) / 2;

  const iconsMarkup = Array.from({ length: count })
    .map((_, index) => {
      const x = startX + index * (iconSize + gap);
      return `<g transform="translate(${x}, ${startY}) scale(${iconSize / 24})" fill="${CHILD_ICON_COLOR}">
        <circle cx="12" cy="5.5" r="3" />
        <path d="M16.5 11.5c0-1.38-1.12-2.5-2.5-2.5h-4c-1.38 0-2.5 1.12-2.5 2.5v4.5h2v5h5v-5h2v-4.5z" />
      </g>`;
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60" viewBox="0 0 120 60">
    ${iconsMarkup}
  </svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const ChildrenWheelOverlay = ({
  isOpen,
  predeterminedChildrenIndex,
  onChildrenAssigned,
}: ChildrenWheelOverlayProps) => {
  const { t } = useTranslation();

  const [mustSpin, setMustSpin] = useState(false);
  const [prizeIndex, setPrizeIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const wheelScale = useWheelScale();

  if (!isOpen) return null;

  const childrenOptions = [0, 1, 2, 3];

  const data = childrenOptions.map((count) => ({
    image: {
      uri: createChildrenIconURI(count),
      offsetX: 60,
      offsetY: 0,
      landscape: true,
      sizeMultiplier: 0.6,
    },
  }));

  const handleSpinClick = () => {
    if (!mustSpin) {
      setPrizeIndex(predeterminedChildrenIndex);
      setMustSpin(true);
    }
  };

  const winningChildren = childrenOptions[predeterminedChildrenIndex];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/85 flex flex-col items-center justify-center-safe overflow-y-auto backdrop-blur-md p-4 transition-opacity duration-500">
      {!showResult ? (
        <div className="bg-white rounded-[2rem] shadow-2xl p-8 flex flex-col items-center max-w-lg w-full text-center border-4 border-teal-600 relative overflow-hidden">
          <h2 className="text-3xl font-black text-teal-800 mb-2">
            {t("children_wheel.possible_children")}
          </h2>
          <p className="text-slate-600 mb-6 font-medium">
            {t("children_wheel.discover_children")}
          </p>

          <div
            className="mb-6 pointer-events-none drop-shadow-2xl flex items-center justify-center"
            style={{ width: wheelScale.size, height: wheelScale.size }}>
            <div style={{ transform: `scale(${wheelScale.scale})` }}>
              <Wheel
                mustStartSpinning={mustSpin}
                prizeNumber={prizeIndex}
                data={data}
                spinDuration={0.3}
                backgroundColors={["#f9bc2f", "#f08666", "#11b0a5"]}
                textColors={["#000000"]}
                outerBorderColor="#ffffff"
                outerBorderWidth={5}
                innerBorderColor="#ffffff"
                innerBorderWidth={3}
                radiusLineColor="#ffffff"
                radiusLineWidth={2}
                perpendicularText={true}
                fontSize={18}
                textDistance={55}
                onStopSpinning={() => {
                  setMustSpin(false);
                  setTimeout(() => setShowResult(true), 400);
                }}
              />
            </div>
          </div>

          <button
            className={`font-black py-4 px-12 rounded-full tracking-widest text-lg transition-all duration-150 ${
              mustSpin
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-amber-500 hover:bg-amber-400 text-white shadow-[0_6px_0_0_#b45309] hover:shadow-[0_2px_0_0_#b45309] hover:translate-y-[4px] cursor-pointer"
            }`}
            onClick={handleSpinClick}
            disabled={mustSpin}
          >
            {mustSpin ? t("job_wheel.spinning") : t("job_wheel.spin")}
          </button>
        </div>
      ) : (
        <>
          <Confetti
            recycle={false}
            numberOfPieces={500}
            initialVelocityY={20}
            gravity={1}
          />
          <div className="bg-white rounded-[2rem] shadow-2xl p-6 md:p-8 flex flex-col items-center max-w-5xl w-full text-center border-4 border-amber-400 animate-bounce-slight overflow-x-auto">
            <h2 className="text-xl font-black text-teal-900 uppercase tracking-widest mb-8">
              {t("children_wheel.congrats")}
            </h2>

            <div className="w-full flex flex-col justify-center items-center rounded-2xl bg-amber-50 border-2 border-amber-200 shadow-inner py-12 mb-8">
              {winningChildren === 0 ? (
                <div className="flex flex-col items-center">
                  <span className="text-7xl font-black text-slate-400 mb-4">
                    0
                  </span>
                  <p className="text-xl font-bold text-slate-600">
                    {t("children_wheel.no_children")}
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="flex items-center gap-4 mb-4 text-teal-800">
                    {Array.from({ length: winningChildren }).map((_, index) => (
                      <div
                        key={index}
                        className="p-3 rounded-2xl bg-teal-100/80 border border-teal-200 shadow-sm animate-bounce-slight"
                      >
                        <ChildSilhouetteSvg className="w-14 h-14 text-teal-800" />
                      </div>
                    ))}
                  </div>
                  <p className="text-xl font-bold text-teal-800">
                    {t("children_wheel.you_got_children", {
                      count: winningChildren,
                    })}
                  </p>
                </div>
              )}
            </div>

            <button
              className="bg-teal-600 hover:bg-teal-700 text-white font-black py-4 px-10 rounded-full shadow-lg transition-transform hover:scale-105 uppercase tracking-wider cursor-pointer"
              onClick={() => {
                setShowResult(false);
                onChildrenAssigned();
              }}
            >
              {t("job_wheel.accept")}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ChildrenWheelOverlay;