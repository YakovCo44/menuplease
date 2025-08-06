import './style/App.css'
import { loadMenuItems, saveMenuItems } from './services/menuService'
import React from 'react'
import demoMenu from './data/demo-menu.json'

function App() {
  const [menuItems, setMenuItems] = React.useState(() => {
  const items = loadMenuItems()
  if (items && items.length > 0) return items
  return demoMenu.map(item => ({
    id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substr(2, 9),
    name: item.name,
    price: item.price
  }))
})

  const [newName, setNewName] = React.useState('')
  const [newPrice, setNewPrice] = React.useState('')

  React.useEffect(() => {
    saveMenuItems(menuItems)
  }, [menuItems])

  function handleDelete(id) {
    setMenuItems(prevItems => prevItems.filter(item => item.id !== id))
  }

  function handleAddItem(e) {
    e.preventDefault()
    if (!newName.trim() || isNaN(Number(newPrice))) return
    setMenuItems(prevItems => [
      ...prevItems,
      {
        id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substr(2, 9),
        name: newName.trim(),
        price: Number(newPrice)
      }
    ])
    setNewName('')
    setNewPrice('')
  }

  return (
    <div>
      <h1>Menu Manager</h1>
      <form onSubmit={handleAddItem} style={{marginBottom: '20px'}}>
        <input
          type="text"
          placeholder="Dish name"
          value={newName}
          onChange={e => setNewName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={newPrice}
          onChange={e => setNewPrice(e.target.value)}
          min="0"
          step="0.01"
          required
        />
        <button type="submit">Add</button>
      </form>
      {menuItems.length === 0 ? (
        <p>No menu items yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th className='delete'>Delete</th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map(item => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>
                  <button className='deleteBtn' onClick={() => handleDelete(item.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App