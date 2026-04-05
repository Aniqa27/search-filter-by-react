import { useMemo, useState } from 'react'
import './App.css'

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const item = ["web development", "mobile development", "game development", "graphic design", "digital marketing", "data science", "artificial intelligence", "machine learning", "cloud computing", "cyber security"];
  const handleChange = (event) => {
    setSearchTerm(event.target.value);
  }


  const filteredItems = useMemo(() => {

    return item.filter((item) =>(
      item.toLowerCase().includes(searchTerm.toLowerCase())
    ))
  },  [searchTerm])
  return (
 <>
 <div className="container"></div>
 <div className="content">
 <h2>Category</h2>
 <input type="text" placeholder="Search..." value={searchTerm} onChange={handleChange} />
 
 
 <ul>
  {filteredItems.map((item, index) => (
    <li key={index}>{item}</li>
  ))}
 </ul>
 </div>
 </>
  )
}

export default App