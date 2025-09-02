import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.tsx'
import { FruitListProvider } from './providers/FruitListContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FruitListProvider>
      <App />
    </FruitListProvider>
    
  </StrictMode>,
)
