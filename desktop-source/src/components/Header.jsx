import React, { useEffect } from 'react'
import useStore from '../store/useStore'
import ThemeSwitcher from './ThemeSwitcher'

const commands = [
    { id: 'whoami', label: 'whoami', component: 'WhoAmI', title: 'System Information' },
    { id: 'skills', label: 'skills', component: 'Skills', title: 'Technical Skills' },
    { id: 'projects', label: 'projects', component: 'Projects', title: 'Portfolio Projects' },
    { id: 'contact', label: 'contact', component: 'Contact', title: 'Contact Information' },
    { id: 'help', label: 'help', component: 'Help', title: 'Available Commands' }
  ]

const Header = () => {
  const { openWindow, clearWindows } = useStore()



  useEffect(() => {
    const view = new URLSearchParams(window.location.search).get('view')
    const command = commands.find(item => item.id === view)
    if (command) useStore.getState().openWindow(command)
  }, [])

  const handleCommand = (command) => {
    openWindow(command)
  }

  const handleClear = () => {
    clearWindows()
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="terminal-title">
          Kirati Rattanaporn
        </div>
        
        <div className="command-buttons">
          <a className="command-button" href="../">classic</a>
          {commands.map((command) => (
            <button
              key={command.id}
              className="command-button"
              onClick={() => handleCommand(command)}
            >
              {command.label}
            </button>
          ))}
          <button
            className="command-button"
            onClick={handleClear}
          >
            clear
          </button>
        </div>
        
        <ThemeSwitcher />
      </div>
    </header>
  )
}

export default Header