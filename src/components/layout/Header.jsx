import { FiMenu, FiSearch } from 'react-icons/fi'

export default function Header() {
  return (
    <header className="bg-[#1f1f1f] text-white px-4 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <FiMenu size={24} />
        <h1 className="text-xl font-semibold">Assignment</h1>
      </div>

      <div className="hidden md:flex items-center bg-white rounded-lg overflow-hidden w-[300px]">
        <input
          type="text"
          placeholder="Find influencers..."
          className="w-full px-4 py-2 outline-none text-black"
        />
        <div className="px-3 text-gray-500">
          <FiSearch />
        </div>
      </div>
    </header>
  )
}