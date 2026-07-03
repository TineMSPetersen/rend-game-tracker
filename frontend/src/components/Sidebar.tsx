import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='w-[18%] min-h-screen border-r-2 border-gray-300'>
      <div className='flex flex-col gap-4 pt-6 pl-[20%] text-[15px]'>
        <h2 className='text-xl uppercase font-bold text-[#242A78]'>Gameplay</h2>
        <NavLink to="/store" className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-xs">
          <p className='hidden md:block'>Store</p>
        </NavLink>
        <NavLink to="/my-characters" className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-xs">
          <p className='hidden md:block'>My Characters</p>
        </NavLink>
        <NavLink to="/characters" className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-xs">
          <p className='hidden md:block'>All Characters</p>
        </NavLink>
        <NavLink to="/addcharacter" className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-xs">
          <p className='hidden md:block'>Create New Character</p>
        </NavLink>
        <NavLink to="/shop" className="flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-xs">
          <p className='hidden md:block'>Shop</p>
        </NavLink>
        
      </div>
    </div>
  )
}

export default Sidebar