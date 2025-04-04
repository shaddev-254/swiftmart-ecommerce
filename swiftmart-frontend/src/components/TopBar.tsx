const TopBar = () => {
    return (
      <div className="w-full bg-gray-100 text-gray-700 text-xs py-2 px-4 flex justify-between items-center">
        {/* Left Links */}
        <div className="flex space-x-4">
          <a href="#" className="hover:underline">Seller Center</a>
          <a href="#" className="hover:underline">Download App</a>
          <a href="#" className="hover:underline">Help Center</a>
        </div>
  
        {/* Country Selector */}
        <div>
          <select className="bg-white border border-gray-300 rounded px-2 py-1 text-xs">
            <option value="us">🇺🇸 USA</option>
            <option value="ke">🇰🇪 Kenya</option>
            <option value="ng">🇳🇬 Nigeria</option>
          </select>
        </div>
      </div>
    );
  };
  
  export default TopBar;
  