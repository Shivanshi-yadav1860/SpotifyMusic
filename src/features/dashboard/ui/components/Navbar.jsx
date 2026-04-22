import React from "react";
import { useSearchParams } from "react-router";

const Navbar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const handleSearch = (e) => {
    const text = e.target.value;
    if (text) {
      setSearchParams({ q: text });
    } else {
      setSearchParams({});
    }
  };
  return (
    <div className="h-16 text-white px-6 flex justify-between items-center bg-black z-50">
      {/* Left: Logo */}
      <div className="flex items-center">
        <svg role="img" height="24" width="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.372 0 0 5.373 0 12s5.372 12 12 12 12-5.373 12-12S18.628 0 12 0zm5.485 17.348a.747.747 0 0 1-1.026.248c-2.81-1.716-6.35-2.105-10.516-1.15a.75.75 0 0 1-.337-1.462c4.545-1.042 8.442-.601 11.63 1.34a.746.746 0 0 1 .249 1.024zm1.464-3.284a.936.936 0 0 1-1.287.308c-3.225-1.982-8.14-2.557-11.958-1.399a.936.936 0 1 1-.55-1.79c4.32-1.31 9.77-.668 13.486 1.62a.936.936 0 0 1 .309 1.261zm.135-3.418c-3.87-2.3-10.231-2.512-13.934-1.389a1.125 1.125 0 0 1-.65-2.155c4.25-1.289 11.27-1.034 15.753 1.63a1.125 1.125 0 1 1-1.169 1.914z"></path>
        </svg>
      </div>

      {/* Center: Search & Home */}
      <div className="flex items-center gap-2 max-w-[500px] w-full justify-center">
        <button className="h-12 w-12 rounded-full bg-[#1F1F1F] items-center justify-center hover:scale-105 transition hidden sm:flex">
          <svg role="img" height="24" width="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.5 3.247a1 1 0 0 0-1 0L4 7.577V20h4.5v-6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v6H20V7.577l-7.5-4.33zM3 7.577l8.5-4.908a2 2 0 0 1 2 0l8.5 4.908c.622.36.994 1.03.994 1.745V20a2 2 0 0 1-2 2h-6a1 1 0 0 1-1-1v-6h-4v6a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V9.322c0-.714.372-1.385.994-1.745z" fillRule="evenodd"></path>
          </svg>
        </button>
        <div className="relative w-full max-w-[400px]">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
             <svg role="img" height="24" width="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10.533 1.279c-5.18 0-9.407 4.14-9.407 9.279s4.226 9.279 9.407 9.279c2.234 0 4.29-.77 5.907-2.058l4.353 4.353a1 1 0 1 0 1.414-1.414l-4.344-4.344a9.157 9.157 0 0 0 2.077-5.816c0-5.14-4.226-9.28-9.407-9.28zm-7.407 9.279c0-4.006 3.302-7.28 7.407-7.28s7.407 3.274 7.407 7.28-3.302 7.279-7.407 7.279-7.407-3.273-7.407-7.28z"></path>
             </svg>
          </div>
          <input 
            type="text" 
            value={query}
            onChange={handleSearch}
            placeholder="What do you want to play?" 
            className="w-full bg-[#242424] text-white hover:bg-[#2A2A2A] rounded-full h-[48px] pl-12 pr-12 focus:outline-none focus:border-2 focus:border-white focus:bg-[#2A2A2A] transition-colors font-medium text-[15px]"
          />
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400 border-l border-gray-600/50 pl-3 mx-1 my-3 h-6 hover:text-white cursor-pointer pointer-events-auto">
             <svg role="img" height="24" width="24" viewBox="0 0 24 24" fill="currentColor"><path d="M1.983 22l-.001-14H1.98c0-1.657 1.343-3 3-3h14.002c1.657 0 3 1.343 3 3v14c0 1.657-1.343 3-3 3H4.982c-1.657 0-3-1.343-3-3zm18-14H4.982c-.552 0-1 .448-1 1v14c0 .552.448 1 1 1h14.002c.552 0 1-.448 1-1v-14c0-.552-.448-1-1-1zm-6 2A4.002 4.002 0 0 1 14 10.002h-4v2h4a2 2 0 1 0-2-2v-4a4.002 4.002 0 0 1 3.985 4z"></path></svg>
          </div>
        </div>
      </div>

      {/* Right: User actions */}
      <div className="flex items-center gap-4 text-gray-400 font-semibold text-[14px]">
        {/* Explore Premium */}
        <button className="bg-white text-black px-4 py-1.5 rounded-full hover:scale-105 transition font-bold text-[13px] hidden lg:block">
          Explore Premium
        </button>

        {/* Install App */}
        <button className="items-center gap-1 hover:text-white transition hover:scale-105 hidden lg:flex">
           <svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M11.53 2.47a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 1 1 1.06-1.06L7 6.44l4.47-4.47a.75.75 0 0 1 1.06 0z"></path>
              <path d="M8 1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM8 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 10.5a.75.75 0 0 1 .75.75v3.25a.75.75 0 0 1-1.5 0v-3.25a.75.75 0 0 1 .75-.75z"></path>
              <path d="M2.5 14H13.5v1.5H2.5z"></path>
           </svg>
           <span className="font-bold text-[13px]">Install App</span>
        </button>

        {/* Notification Bell */}
        <button className="hover:text-white hover:scale-105 transition ml-2">
           <svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.5a4 4 0 0 0-4 4v3.27a.75.75 0 0 1-.1.373L2.255 12h11.49L12.1 9.142a.75.75 0 0 1-.1-.374V5.5a4 4 0 0 0-4-4zm-5.5 4a5.5 5.5 0 0 1 11 0v3.067l2.193 3.809a.75.75 0 0 1-.65 1.124H10.5a2.5 2.5 0 0 1-5 0H1.457a.75.75 0 0 1-.65-1.124L3 8.569V5.5zm4.5 8a1 1 0 1 0 2 0H7z"></path></svg>
        </button>

        {/* Connections/Group */}
        <button className="hover:text-white hover:scale-105 transition">
           <svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M11.364 8.761A4.52 4.52 0 0 0 14.5 5 4.5 4.5 0 0 0 10 1.341 4.53 4.53 0 0 0 5.5 5a4.52 4.52 0 0 0 3.136 3.761C4.42 9.539 1.5 12.193 1.5 15.5v.5h17v-.5c0-3.307-2.92-5.961-7.136-6.739zM10 2.841a3.03 3.03 0 0 1 3 3 3.02 3.02 0 0 1-3 3 3.03 3.03 0 0 1-3-3 3.02 3.02 0 0 1 3-3zm-7 11.659v-.5c0-2.317 2.05-4.225 5.018-5.067a4.49 4.49 0 0 0 3.964 0C14.95 9.775 17 11.683 17 14v.5H3z"></path></svg>
        </button>

        <button className="h-8 w-8 rounded-full bg-[#535353] text-white font-bold text-sm flex items-center justify-center hover:scale-105 transition ml-2">
          S
        </button>
      </div>
    </div>
  );
};

export default Navbar;
