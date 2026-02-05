const Navbar = () => {
  return (
    <header className="h-16 bg-white border-b flex items-center px-6">
      <div className="font-semibold text-lg text-blue-600">Online Notes Organizer Web Application</div>

      <div className="flex-1 flex justify-center">
        <input
          className="w-96 px-4 py-2 rounded-lg text-sm bg-slate-100 focus:bg-white border border-transparent focus:border-slate-300 outline-none"
          placeholder="Search notes"
        />
      </div>

      {/* <div className="flex items-center gap-4">
        <span className="text-sm text-slate-600">Hemant</span>
        <div className="h-8 w-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm">
          H
        </div>
      </div> */}
    </header>
  );
};

export default Navbar;
