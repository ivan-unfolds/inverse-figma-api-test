import React from 'react'
import Button from './components/Button'
import ButtonDisabled from './components/ButtonDisabled'
import InfoBadge from './components/InfoBadge'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Figma Component Gallery
        </h1>
        
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Button Component</h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Disabled State (from Figma)</h3>
                <Button label="Label" disabled={true} />
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Enabled State</h3>
                <Button label="Click Me" disabled={false} />
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">With Icons (placeholder)</h3>
                <Button 
                  label="With Icons" 
                  leftIcon={<span>←</span>}
                  rightIcon={<span>→</span>}
                  disabled={false} 
                />
              </div>
            </div>
          </div>
        </section>
        
        {/* Generated: 2025-07-18 10:30:00 */}
        {/* Figma: https://www.figma.com/design/BKgQ2JV2zWEwqkjJAOD7tc/PDS-Components--hackathon-?node-id=88-2402 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Button Disabled Component - Generated 2025-07-18 10:30
          </h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Disabled State (Large, Filled)</h3>
                <ButtonDisabled label="Disabled Button" />
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">With Left Icon</h3>
                <ButtonDisabled 
                  label="With Icon" 
                  leftIcon={
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="8" stroke="hsl(192.6,76%,95.1%)" strokeWidth="1.75" />
                    </svg>
                  }
                />
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">With Both Icons</h3>
                <ButtonDisabled 
                  label="Two Icons" 
                  leftIcon={
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="8" stroke="hsl(192.6,76%,95.1%)" strokeWidth="1.75" />
                    </svg>
                  }
                  rightIcon={
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M8 6l4 4-4 4" stroke="hsl(192.6,76%,95.1%)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  }
                />
              </div>
            </div>
          </div>
        </section>
        
        {/* Generated: 2025-07-18 15:45:00 */}
        {/* Figma: https://www.figma.com/design/BKgQ2JV2zWEwqkjJAOD7tc/PDS-Components--hackathon-?node-id=102-13725 */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Info Badge Component - Generated 2025-07-18 15:45
          </h2>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Default Info Badge</h3>
                <InfoBadge label="Label" />
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Info Badge with Custom Text</h3>
                <InfoBadge label="Information" />
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-2">Multiple Badges</h3>
                <div className="flex gap-2">
                  <InfoBadge label="New" />
                  <InfoBadge label="Updated" />
                  <InfoBadge label="Important" />
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <div className="text-sm text-gray-500 mt-8">
          <p>Components generated from Figma designs using Token Studio tokens.</p>
        </div>
      </div>
    </div>
  )
}

export default App