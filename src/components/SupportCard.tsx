import { FaArrowRight } from "react-icons/fa";

const SupportCard = () => {
  return (
    <>
      <div className="flex justify-between items-start mb-2">
        <div>
          <div
            className="text-3xl font-light text-gray-900 dark:text-white"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Thu
          </div>
          <div
            className="text-3xl font-light text-gray-300 dark:text-white/30"
            style={{ fontFamily: "Georgia, serif" }}
          >
            24th
          </div>
        </div>
        <div className="text-right">
          <span className="block text-[11px] text-gray-400 dark:text-white/50">Grand opening</span>
          <span className="block text-[11px] text-gray-400 dark:text-white/50">New store</span>
        </div>
      </div>

      <div
        className="flex-1 relative flex items-center justify-center my-4"
        style={{ minHeight: "140px" }}
      >
        <div
          className="absolute w-44 h-44 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,140,66,0.2) 0%, transparent 70%)",
            left: "0px",
          }}
        />
        <div
          className="absolute w-36 h-36 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 60% 40%, #ff8c42, #ff6b1a 50%, rgba(255,107,26,0) 80%)",
            right: "-10px",
          }}
        />
      </div>

      {/* Info */}
      <div className="mt-auto">
        <p className="text-xl text-gray-800 dark:text-white/90 leading-7 mb-3">
          18 PM
          <br /> Chungi Amer Sidhu
          <br /> Lahore
        </p>
        <div className="flex items-center justify-between">
          <div className="flex flex-col items-center gap-0.5">
            <span className="text-[10px] text-gray-600 dark:text-white/50 tracking-wide">
              Coddy
            </span>
          </div>
          <div className="flex items-center bg-gray-900 dark:bg-white/10 rounded-full overflow-hidden">
            <span className="text-xl text-white px-3 py-2">Join in</span>
            <div className="w-7 h-7 bg-white/15 rounded-full flex items-center justify-center m-1 cursor-pointer">
              <span className="text-white text-xs">{<FaArrowRight/>}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SupportCard;
