"use client";

const BottomBar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-100 border-t border-gray-200 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-3 sm:py-4">
          {/* Left Side - Ask a Question */}
          <div className="flex items-center gap-3 flex-1 w-full sm:w-auto">
            <svg
              className="w-5 h-5 text-gray-700 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <div className="flex items-center gap-2 flex-1 bg-white rounded px-4 py-2.5 border border-gray-200">
              <span className="text-sm text-gray-600 whitespace-nowrap">Ask a Question</span>
              <input
                type="text"
                placeholder="What does the Tesla app do?"
                className="flex-1 text-sm text-gray-700 bg-transparent border-none outline-none placeholder-gray-400 min-w-0"
              />
              <button className="text-gray-600 hover:text-gray-800 transition-colors flex-shrink-0">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 10l7-7m0 0l7 7m-7-7v18"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Side - Schedule a Drive */}
          <button className="flex items-center gap-2 px-6 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded transition-all duration-300 whitespace-nowrap">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="8" strokeWidth={2} />
              <circle cx="12" cy="12" r="2" strokeWidth={2} />
              <path d="M12 4 L12 8 M12 16 L12 20 M4 12 L8 12 M16 12 L20 12" strokeWidth={2} strokeLinecap="round" />
            </svg>
            <span>Schedule a Drive Today</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BottomBar;
