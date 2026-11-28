import { GrTask } from "react-icons/gr";

export default function Header() {
  return (
    <header>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <nav className="flex items-center gap-2">
            <button class=" bg-teal-700 p-2 rounded-md">
              <GrTask class="text-2xl" />
            </button>

            <h1 className="text-lg font-bold tracking-tight sm:text-2xl">
              Task Manager
            </h1>
          </nav>
        </div>
        <div class="flex items-center gap-4">
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              className="rounded-full bg-teal-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-800 sm:px-5 sm:py-2.5"
              href="#"
            >
              Login
            </a>

            <a
              className="rounded-full bg-gray-200 px-4 py-2 text-sm font-medium text-teal-700 transition-colors hover:bg-gray-300 sm:px-5 sm:py-2.5"
              href="#"
            >
              Register
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
