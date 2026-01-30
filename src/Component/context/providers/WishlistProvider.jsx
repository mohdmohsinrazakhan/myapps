import { useReducer, useState } from 'react'
import { WishlistContext } from '../Context';

const WishlistProvider = ({children}) => {
    //const [name, setName] = useState('Mohd Mohsin Raza')
    // const WishlistProvider = ({children}) => {
        const WishlistReducer = (state,action) => {
            const {type, payload} = action
            switch(type){
                case "ADD_TO_WISHLIST":
                    console.log("Add to wishlist")
                    return {
                        ...state,
                        wishlistItem: [
                            ...state.wishlistItem,
                            {
                                id: payload.id,
                                title: payload.title,
                                thumbnail: payload.thumbnail
                            }
                        ]

                    }
                case "REMOVE_FROM_WISHLIST":
                    console.log("Remove from wishlist")
                    return {
                        ...state,
                        wishlistItem: state.wishlistItem.filter((product) => product.id !== payload),
                    }
                default:
                    return state
            }
            console.log("Current state: " +JSON.stringify (state))
            console.log("Current action: " +JSON.stringify (action))
            return state
        }
    

    const [ wishlistState,wishlistDispatch] = useReducer(WishlistReducer,{
        userId: 1,
        wishlistItem: [
           
        ],
    })
  return (
    <WishlistContext.Provider value={{ wishlistState,wishlistDispatch}}>
      {children}
    </WishlistContext.Provider>
  )
}

export default WishlistProvider
//  {
//                 id: 1,
//                 title: "Essence Mascara Lash Princess",
//                 thumbnail: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
//             },
//             {
//                 id: 2,
//                 title: "Eyeshadow Palette with Mirror",
//                 thumbnail: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp"
//             },
//             {
//                 id: 3,
//                 title: "Eyeshadow Palette with Mirror",
//                 thumbnail: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp"
//             }