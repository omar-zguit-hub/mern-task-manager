import { FaListUl, FaRegClock, FaRegCheckCircle } from "react-icons/fa";

const TaskBoard = () => {
  return (
    <section className="min-h-full w-full p-6 md:p-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-md font-semibold tracking-tight md:text-2xl">
            Task Overview
          </h1>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Total Tasks */}
        <div className=" h-35 rounded-3xl flex justify-between p-5 transition-all duration-300 border-2">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              24
            </h2>
            <p className="mt-3 text-lg text-gray-400 md:text-2xl">
              Total tasks
            </p>
          </div>
          <FaListUl className="mb-5 h-10 w-10 text-violet-400 m-2" />
        </div>

        {/* In Progress */}
        <div className=" h-35 rounded-3xl flex justify-between p-5 transition-all duration-300 border-2">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              15
            </h2>
            <p className="mt-3 text-lg text-gray-400 md:text-2xl">
              In progress
            </p>
          </div>
          <FaRegClock className="mb-5 h-10 w-10 text-amber-400 m-2" />
        </div> 

        {/* Completed */}
        <div className=" h-35 rounded-3xl flex justify-between p-5 transition-all duration-300 border-2">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              15
            </h2>
          <p className="mt-3 text-lg text-gray-400 md:text-2xl">Completed</p>

          </div>
          <FaRegCheckCircle className="mb-5 h-10 w-10 text-emerald-400 m-2" />
        </div>  
      </div>
    </section>
  );
};

export default TaskBoard;
