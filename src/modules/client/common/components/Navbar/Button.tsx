import Link from "next/link";

const Button = () => {
  return (
    <Link href="/list">
      <button 
        className="text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded text-xs sm:text-sm font-medium hover:opacity-90 transition-all duration-300 whitespace-nowrap"
        style={{ 
          background: 'linear-gradient(to right, #175388, #68238C)'
        }}
      >
        List
      </button>
    </Link>
  );
};

export default Button;