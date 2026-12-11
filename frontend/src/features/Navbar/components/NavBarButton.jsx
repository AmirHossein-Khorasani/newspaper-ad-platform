const NavBarButton = () => {
  return (
    <button className="md:hidden text-white p-1 hover:text-amber-400 transition-colors">
      <svg
        className="w-7 h-7"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M4 6h16M4 12h16M4 18h16"
        ></path>
      </svg>
    </button>
  );
};

export default NavBarButton;
