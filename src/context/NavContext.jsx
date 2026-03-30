import React, { createContext, useState } from 'react'

export const NavMenuContext = createContext()

const NavContext = ({children}) => {
  const [navOpen, setNavOpen] = useState(false)
  return (
    <div>
      <NavMenuContext.Provider value={{navOpen, setNavOpen}} >
        {children}
      </NavMenuContext.Provider>
    </div>
  )
}

export default NavContext