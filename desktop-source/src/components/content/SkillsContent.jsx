import React from 'react'
import TypedText from '../TypedText'
import contentData from '../../data/content.json'

const SkillsContent = () => {
  const { skills } = contentData

  return (
    <div className="content-section">
      <div className="content-title">
        <TypedText strings={['$ skills --list']} typeSpeed={100} showCursor={false} />
      </div>

      <div className="skill-grid">
        {Object.entries(skills).filter(([, entries]) => Array.isArray(entries) && entries.length).map(([category, entries]) => (
          <div className="skill-category" key={category}>
            <div className="skill-category-title">{category.charAt(0).toUpperCase() + category.slice(1)}</div>
            <ul className="skill-list">
              {entries.map((skill) => <li key={skill} className="skill-item">{skill}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="content-text" style={{ marginTop: '20px' }}>
        <TypedText 
          strings={[
            'Proficient in modern web technologies...',
            'Always learning and adapting to new frameworks...',
            'Focused on clean, maintainable code...'
          ]} 
          typeSpeed={40} 
          backSpeed={20}
          loop={true}
        />
      </div>
    </div>
  )
}

export default SkillsContent