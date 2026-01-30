import { useState } from 'react'
import { UserContext } from '../Context';

const UserProvider = ({children}) => {
    const [name, setName] = useState('Mohd Mohsin Raza')
  return (
    <UserContext.Provider value={{name, setName}}>
      {children}
    </UserContext.Provider>
  )
}

export default UserProvider
