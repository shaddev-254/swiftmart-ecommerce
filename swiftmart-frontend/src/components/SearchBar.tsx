const SearchBar = () => {
    return (
      <div className="flex flex-1 mx-4">
        <input 
          type="text" 
          placeholder="Search for products..." 
          className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>
    );
  };
  
  export default SearchBar;
  