import React, { useRef, useState } from 'react'
import Draggable from 'react-draggable'
import { IoClose, IoRemove } from 'react-icons/io5'
import useStore from '../store/useStore'

const Window = ({ id, title, position, zIndex, children }) => {
  const nodeRef = useRef(null)
  const [minimized, setMinimized] = useState(false)
  const { closeWindow, bringToFront, updateWindowPosition } = useStore()

  const handleDragStart = () => {
    bringToFront(id)
  }

  const handleDragStop = (e, data) => {
    updateWindowPosition(id, { x: data.x, y: data.y })
  }

  const handleClose = () => {
    closeWindow(id)
  }

  const handleMinimize = () => {
    setMinimized(value => !value)
    bringToFront(id)
  }

  const handleClick = () => {
    bringToFront(id)
  }

  return (
    <Draggable
      nodeRef={nodeRef}
      handle=".window-header"
      cancel=".window-controls"
      defaultPosition={position}
      onStart={handleDragStart}
      onStop={handleDragStop}
      bounds="parent"
    >
      <div
        ref={nodeRef}
        className={minimized ? "window is-minimized" : "window"}
        style={{ zIndex }}
        onClick={handleClick}
      >
        <div className="window-header">
          <div className="window-title">
            {title}
          </div>
          <div className="window-controls">
            <button
              className="window-control"
              onClick={handleMinimize}
              title={minimized ? "Restore window" : "Minimize"}
              aria-label={minimized ? "Restore window" : "Minimize"}
              aria-expanded={!minimized}
            >
              <IoRemove />
            </button>
            <button
              className="window-control"
              onClick={handleClose}
              title="Close"
            >
              <IoClose />
            </button>
          </div>
        </div>
        <div className="window-content" hidden={minimized}>
          {children}
        </div>
      </div>
    </Draggable>
  )
}

export default Window