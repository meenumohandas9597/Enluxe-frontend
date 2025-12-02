import React from "react";

function Preloader() {
    return (
        <>
            {/* <div className="fixed inset-0 flex items-center justify-center bg-[#F6F2ED] z-9999">
                <div className="w-14 h-14 border-4 border-[#7D5A47] border-t-transparent rounded-full animate-spin"></div>
            </div> */}

            {/*  */}
            <div className="fixed inset-0 flex items-center justify-center bg-[#F6F2ED] z-9999">
                <div className="flex gap-1 text-4xl font-bold tracking-wide text-[#7D5A47]">
                    {"ENLUXE".split("").map((letter, i) => (
                        <span
                            key={i}
                            className="animate-pulse"
                            style={{ animationDelay: `${i * 0.2}s` }}
                        >
                            {letter}
                        </span>
                    ))}
                </div>
            </div>

            {/*  */}
            {/* <div className="fixed inset-0 bg-[#F6F2ED] flex items-center justify-center z-[9999]">
                <div className="grid grid-cols-2 gap-2">
                    <div className="w-8 h-8 bg-[#7D5A47] animate-ping"></div>
                    <div className="w-8 h-8 bg-[#A57C64] animate-pulse"></div>
                    <div className="w-8 h-8 bg-[#CBB9AE] animate-pulse"></div>
                    <div className="w-8 h-8 bg-[#7D5A47] animate-ping"></div>
                </div>
            </div> */}

            {/*  */}
            {/* <div className="fixed inset-0 bg-[#F6F2ED] flex items-center justify-center z-[9999]">
                <div className="relative w-40 h-1 bg-[#D3C2B5] overflow-hidden rounded-full">
                    <div className="absolute w-1/3 h-full bg-[#7D5A47] animate-[lineMove_1.2s_linear_infinite]"></div>
                </div>

                <style>
                    {`
          @keyframes lineMove {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(300%); }
          }
        `}
                </style>
            </div> */}

            {/*  */}
            {/* <div className="fixed inset-0 bg-[#F6F2ED] flex items-center justify-center z-[9999]">
                <div className="relative">
                    <div className="w-20 h-20 border-4 border-[#7D5A47] border-t-transparent rounded-full animate-spin"></div>
                    <div className="absolute inset-2 w-16 h-16 border-4 border-[#A57C64] border-b-transparent rounded-full animate-[spinReverse_2s_linear_infinite]"></div>
                </div>

                <style>
                    {`
          @keyframes spinReverse {
            0% { transform: rotate(0); }
            100% { transform: rotate(-360deg); }
          }
        `}
                </style>
            </div> */}
        </>
    );
}
export default Preloader
