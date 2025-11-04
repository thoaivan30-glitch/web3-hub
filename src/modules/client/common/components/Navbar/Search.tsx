const Search = () => {
  return (
    <div className="relative w-full">
      <div className="relative w-full bg-[#0E1135] border border-[#0E1135] rounded-full h-[36px]">
        <input
          type="text"
          placeholder="Search for Web3 Domain Websites"
          aria-label="Search for Web3 Domain Websites"
          className="w-full h-full pl-3 sm:pl-4 pr-10 sm:pr-11 text-gray-300 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2 focus:ring-offset-[#0E1135] transition-all duration-200 bg-transparent rounded-full text-xs sm:text-sm placeholder:text-xs sm:placeholder:text-sm"
        />
        <button
          type="button"
          aria-label="Search"
          className="absolute top-1/2 right-1 -translate-y-1/2 bg-white rounded-full h-7 w-7 sm:h-7 sm:w-7 flex items-center justify-center hover:bg-gray-50 transition-colors flex-shrink-0"
        >
          <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Search;