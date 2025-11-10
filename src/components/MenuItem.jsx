import React from 'react'

const MenuItem = ({name,price,isSpecial}) => {
  return (
    <div>
        <p>{name} {isSpecial? "🔥":""}{" - ₹"}{price}</p>
    </div>
  )
}

export default MenuItem