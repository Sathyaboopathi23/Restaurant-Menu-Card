import React from 'react'
import MenuSection from './components/MenuSection'

const App = () => {
  const menu={
    Appetizers: [
    { id: 1, name: "Garlic Bread", price: 120, isSpecial: false },
    { id: 2, name: "Spicy Wings", price: 180, isSpecial: true }
    ],

    MainCourses: [
    { id: 3, name: "Chicken Tandoori Mandi", price: 350, isSpecial: true },
    { id: 4, name: "Chicken Pickle Biriyani", price: 250, isSpecial: false }
    ],

    Desserts: [
    { id: 5, name: "Nuts Falluda", price: 190, isSpecial: true },
    { id: 6, name: "Ice Cream", price: 90, isSpecial: false }
    ]
  }
  return (
    <div style={{margin: "30px"}}>
      <h1>Restaurant Menu Board</h1>
      <MenuSection 
      categoryTitle="Appetizers"
      items={menu.Appetizers}
      />
      <MenuSection 
      categoryTitle="MainCourses"
      items={menu.MainCourses}
      />
      <MenuSection 
      categoryTitle="Desserts"
      items={menu.Desserts}
      />
    </div>
  )
}

export default App