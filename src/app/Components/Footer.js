const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white">
              Tools Issue Management System</h2>
            <p className="text-sm text-gray-400 mt-1">
              Manage tools efficiently with ease.</p>
          </div>

          <div className="flex gap-6 text-sm">
            <a href="" className="hover:text-white transition">
              Home</a>
            <a href="" className="hover:text-white transition">
              Register</a>
            <a href="" className="hover:text-white transition">
              Admin Login</a>
          </div>
        </div>

        <hr className="border-gray-700 my-6" />

        <div className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Tools Issue Management System. All Rights
          Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;