import './App.css'
import ChatWindow from './Components/ChatWindow/ChatWindow.jsx'
import SideBar from './Components/Sidebar/SideBar.jsx'

function App() {
  return (
    <div className="main">
      <SideBar />
      <ChatWindow />
    </div>
  )
}

export default App

