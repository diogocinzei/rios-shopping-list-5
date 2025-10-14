import { useState, useEffect } from 'react'
import { Plus, Minus, RotateCcw, Search, ShoppingCart, Package } from 'lucide-react'
import { Button } from './components/ui/button'
import { Input } from './components/ui/input'
import { Badge } from './components/ui/badge'
import './App.css'

// Dados iniciais
const initialItems = [
  // BOOKER - Carnes
  { id: 1, name: 'PEITO DE FRANGO', category: 'BOOKER - Carnes', quantity: 0 },
  { id: 2, name: 'PRESUNTO DEFUM', category: 'BOOKER - Carnes', quantity: 0 },
  { id: 3, name: 'PORK COLLAR', category: 'BOOKER - Carnes', quantity: 0 },
  { id: 4, name: 'LEG LAMB SEM OSSO', category: 'BOOKER - Carnes', quantity: 0 },
  { id: 5, name: 'BACON', category: 'BOOKER - Carnes', quantity: 0 },
  { id: 6, name: 'COZINHA', category: 'BOOKER - Carnes', quantity: 0 },
  
  // BOOKER - Produtos
  { id: 7, name: 'BATATA GRANDE', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 8, name: 'CEBOLA BRANCA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 9, name: 'CEBOLA ROXA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 10, name: 'BATATA P/FRITAR', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 11, name: 'BATATA BABY', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 12, name: 'LIMAO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 13, name: 'ABACAXI', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 14, name: 'SALADA VERDE MIX', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 15, name: 'TOMATE', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 16, name: 'ALHO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 17, name: 'COENTRO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 18, name: 'HORTELA/ MINT', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 19, name: 'CENOURA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 20, name: 'CHANTILLY', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 21, name: 'SINGLE CREAM', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 22, name: 'DOUBLE CREAM', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 23, name: 'MANTEIGUINHA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 24, name: 'MARGARINA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 25, name: 'POLPA D MARACUJA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 26, name: 'FUDGE CAKE', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 27, name: 'CHEESECAKE', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 28, name: 'ESTOQUE SECO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 29, name: 'GRAO DE BICO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 30, name: 'TOMATE SECO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 31, name: 'FEIJAO ENCARNADO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 32, name: 'MOLHO DE TOMATE', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 33, name: 'ARROZ', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 34, name: 'MACARRAO FUSILI', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 35, name: 'CAJUN TEMPERO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 36, name: 'OREGANO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 37, name: 'MAIONESE', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 38, name: 'MOLHO DE PIMENTA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 39, name: 'MOLHO D PIM DOCE', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 40, name: 'CATCHUP', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 41, name: 'MOSTARDA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 42, name: 'MOLHO BQ', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 43, name: 'OLEO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 44, name: 'AZEITE', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 45, name: 'MAIZENA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 46, name: 'VINAGRE BRANCO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 47, name: 'CEBOLINHA CONSERVA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 48, name: 'PEPINO CONSERVA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 49, name: 'AZEITONA VERDE', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 50, name: 'AZEITONA PRETA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 51, name: 'TOPPING CHOCOLATE', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 52, name: 'TOPPING MORANGO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 53, name: 'TOPPING CARAMELO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 54, name: 'BISCOITO P/SOBREMESA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 55, name: 'CHOCOLATE GRANULADO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 56, name: 'CHOCOLATE EM PO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 57, name: 'DETERGENTE FAIRY', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 58, name: 'DETEGENTE P/ CHAO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 59, name: 'LIXIVIA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 60, name: 'PAPEL FILME', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 61, name: 'BAR', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 62, name: 'BULMERS ORIGINAL', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 63, name: 'BULMERS RED', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 64, name: 'DESPERADOS', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 65, name: 'CORONA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 66, name: 'PERONI', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 67, name: 'SUCO DE LARANJA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 68, name: 'SUCO DE MANGA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 69, name: 'SUCO DE GOIABA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 70, name: 'SUCO  DE MA₢NA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 71, name: 'SUCO DE ABACAXI', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 72, name: 'SUCO MARACUJA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 73, name: 'SUCO DE CRANBERRY', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 74, name: 'LEMONADE PACK', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 75, name: 'SODA WATER', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 76, name: 'TONIC WATER', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 77, name: 'FANTA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 78, name: 'COCA COLA', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 79, name: 'COCA DIET', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 80, name: 'COCA ZERO', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 81, name: '7UP', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 82, name: 'AGUA COM GAS', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 83, name: 'AGUA SEM GAS', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 84, name: 'LIME CORDIAL', category: 'BOOKER - Produtos', quantity: 0 },
  { id: 85, name: 'BLACKCURRANT', category: 'BOOKER - Produtos', quantity: 0 },
  
  // LIDEL - Produtos
  { id: 86, name: 'TOMATINHO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 87, name: 'PEPINO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 88, name: 'BETERRABA PACK', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 89, name: 'BETERRABA FRESCA', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 90, name: 'PAO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 91, name: 'PIMENTAO MIX PACK', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 92, name: 'BERINGELA GOURGETE', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 93, name: 'REPOLHO BRANCO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 94, name: 'REPOLHO ROXO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 95, name: 'LARANJA', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 96, name: 'MA₢AN', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 97, name: 'LIMAO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 98, name: 'BANANA', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 99, name: 'PESTO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 100, name: 'CUSCUS', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 101, name: 'CEBOLINHA VERDE', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 102, name: 'OVOS', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 103, name: 'A₢UCAR', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 104, name: 'PAO RALADO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 105, name: 'LEITE CONDENSADO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 106, name: 'VINAGRE BALSAMICO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 107, name: 'CARNE MOIDA', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 108, name: 'LEITE', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 109, name: 'SORVETE BAUNILHA', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 110, name: 'SOVERTE MORANGO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 111, name: 'SORVETE CHOCOLATE', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 112, name: 'MILHO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 113, name: 'ERVILHA', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 114, name: 'BROCOLIS', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 115, name: 'QUEIJO EM BARRA', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 116, name: 'QUEIJO RALADO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 117, name: 'INDIANO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 118, name: 'PIMENTA FRANGO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 119, name: 'LOURO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 120, name: 'CHICKEN STOCK', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 121, name: 'PEDIDO ANNY ONLINE', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 122, name: 'ROLO PAPEL COZINHA', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 123, name: 'PAPEL HIGIENICO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 124, name: 'DETERGENTE P/MAQUINA', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 125, name: 'RINSE AID MAQUINA', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 126, name: 'DEGREASER/DESENGORD', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 127, name: 'ESPONJA AMARELA', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 128, name: 'ESPONJA DE ACO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 129, name: 'LUVAS', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 130, name: 'PAPEL ALUMINIO', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 131, name: 'HAND SOAP', category: 'LIDEL - Produtos', quantity: 0 },
  { id: 132, name: 'SANITISER', category: 'LIDEL - Produtos', quantity: 0 },
]

function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('shopping-list-items')
    return saved ? JSON.parse(saved) : initialItems
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')

  // Salvar no localStorage sempre que mudar
  useEffect(() => {
    localStorage.setItem('shopping-list-items', JSON.stringify(items))
  }, [items])

  // Atualizar quantidade
  const updateQuantity = (id, newQuantity) => {
    const qty = parseInt(newQuantity) || 0
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(0, qty) } : item
    ))
  }

  // Incrementar
  const incrementQuantity = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ))
  }

  // Decrementar
  const decrementQuantity = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, quantity: Math.max(0, item.quantity - 1) } : item
    ))
  }

  // Resetar tudo
  const resetAll = () => {
    if (confirm('Tem certeza que deseja resetar todas as quantidades?')) {
      setItems(items.map(item => ({ ...item, quantity: 0 })))
    }
  }

  // Filtros
  const categories = ['Todos', ...new Set(items.map(item => item.category))]
  
  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'Todos' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = []
    acc[item.category].push(item)
    return acc
  }, {})

  // Stats
  const totalItems = items.length
  const itemsWithQuantity = items.filter(item => item.quantity > 0).length
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Rios Brazil</h1>
                <p className="text-sm text-orange-100">Lista de Compras</p>
              </div>
            </div>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={resetAll}
              className="gap-2 bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              <RotateCcw className="w-4 h-4" />
              Resetar
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg">
              <div className="text-xs text-orange-100 font-medium mb-1">Total Itens</div>
              <div className="text-2xl font-bold">{totalItems}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg">
              <div className="text-xs text-orange-100 font-medium mb-1">Com Quantidade</div>
              <div className="text-2xl font-bold">{itemsWithQuantity}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg">
              <div className="text-xs text-orange-100 font-medium mb-1">Total Unidades</div>
              <div className="text-2xl font-bold">{totalQuantity}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6 pb-20">
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Buscar item..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-11 bg-white border-gray-200 focus:border-orange-400 focus:ring-orange-400"
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          {categories.map(cat => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat)}
              className={selectedCategory === cat ? "bg-orange-500 hover:bg-orange-600" : ""}
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Items List */}
        {Object.keys(groupedItems).length === 0 ? (
          <div className="text-center py-16">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Nenhum item encontrado</p>
          </div>
        ) : (
          Object.entries(groupedItems).map(([category, categoryItems]) => (
            <div key={category} className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <h2 className="text-lg font-semibold text-gray-800">{category}</h2>
                <Badge variant="secondary" className="text-xs">
                  {categoryItems.length}
                </Badge>
              </div>
              <div className="space-y-2">
                {categoryItems.map(item => (
                  <div
                    key={item.id}
                    className={`
                      flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-200
                      ${item.quantity > 0
                        ? 'bg-gradient-to-r from-orange-50 to-amber-50 border-orange-300 shadow-sm' 
                        : 'bg-white border-gray-200'
                      }
                    `}
                  >
                    <span className={`
                      flex-1 text-base transition-all
                      ${item.quantity > 0 ? 'text-gray-900 font-semibold' : 'text-gray-700'}
                    `}>
                      {item.name}
                    </span>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 rounded-lg border-2 hover:bg-red-50 hover:border-red-300"
                        onClick={(e) => {
                          e.stopPropagation()
                          decrementQuantity(item.id)
                        }}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      
                      <Input
                        type="number"
                        min="0"
                        value={item.quantity}
                        onChange={(e) => {
                          e.stopPropagation()
                          updateQuantity(item.id, e.target.value)
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-16 h-9 text-center font-bold text-lg border-2 focus:border-orange-400"
                      />
                      
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 rounded-lg border-2 hover:bg-green-50 hover:border-green-300"
                        onClick={(e) => {
                          e.stopPropagation()
                          incrementQuantity(item.id)
                        }}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-3">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-gray-500">
          Use os botões + e - ou digite a quantidade necessária
        </div>
      </footer>
    </div>
  )
}

export default App

