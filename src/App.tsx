import { ElementInspector } from "element-prompt-builder";
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-background">
      {import.meta.env.DEV && <ElementInspector />}
      <Dashboard />
    </div>
  )
}

export default App
