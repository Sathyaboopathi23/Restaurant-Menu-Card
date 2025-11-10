import React from 'react'
import MenuItem from './MenuItem'

const MenuSection = ({categoryTitle, items}) => {
  return (
    <div>
        <h2>{categoryTitle}</h2>
        {items.map(item=>(
          <MenuItem 
          key={item.id}
          name={item.name}
          price={item.price}
          isSpecial={item.isSpecial}
          />
        ))}
    </div>
  )
}

export default MenuSection