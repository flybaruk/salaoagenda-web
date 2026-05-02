import { Button } from "@/components/ui/button"

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background text-foreground">
      <h1 className="text-4xl font-bold">SalaoAgenda</h1>
      <Button>Agendar horário</Button>
      <Button variant="outline">Cancelar</Button>
    </div>
  )
}

export default App
