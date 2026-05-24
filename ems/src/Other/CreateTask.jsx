import React from 'react'

const CreateTask = () => {
  return (
    <div className="mt-10">

        <form className="flex w-full bg-[#2a2a2a] p-8 rounded-xl flex-wrap items-start justify-between gap-10">

          <div className="w-1/3">

            <div className="mb-4">
              <h3 className="text-sm text-gray-300 mb-1">
                Task Title
              </h3>

              <input
                className="text-sm py-2 px-3 w-4/5 rounded outline-none bg-transparent border border-gray-500"
                type="text"
                placeholder="Make a UI Design"
              />
            </div>

            <div className="mb-4">
              <h3 className="text-sm text-gray-300 mb-1">
                Date
              </h3>

              <input
                className="text-sm py-2 px-3 w-4/5 rounded outline-none bg-transparent border border-gray-500"
                type="date"
              />
            </div>

            <div className="mb-4">
              <h3 className="text-sm text-gray-300 mb-1">
                Assign To
              </h3>

              <input
                className="text-sm py-2 px-3 w-4/5 rounded outline-none bg-transparent border border-gray-500"
                type="text"
                placeholder="Employee Name"
              />
            </div>

            <div className="mb-4">
              <h3 className="text-sm text-gray-300 mb-1">
                Category
              </h3>

              <input
                className="text-sm py-2 px-3 w-4/5 rounded outline-none bg-transparent border border-gray-500"
                type="text"
                placeholder="design, dev etc.."
              />
            </div>

          </div>

          <div className="w-1/2 flex flex-col">

            <h3 className="text-sm text-gray-300 mb-1">
              Description
            </h3>

            <textarea
              className="w-full h-44 rounded border border-gray-500 bg-transparent outline-none p-3 text-sm resize-none"
              cols="30"
              rows="10"
            ></textarea>

            <button className="mt-5 bg-emerald-600 hover:bg-emerald-700 transition py-3 rounded text-white font-semibold">
              Create Task
            </button>

          </div>

        </form>

      </div>
  )
}

export default CreateTask
