import { BINS } from '../data/bins'
import { ITEMS } from '../data/items'
import { BinStripe } from './Bin'
import { ItemCard } from './ItemCard'

// Dekoratívna ukážka: predmety padajú do košov v slučke
const DEMO_ITEM_IDS = ['banana', 'juice-carton', 'pet-deposit']
const DEMO_ITEMS = DEMO_ITEM_IDS.map((id) => ITEMS.find((item) => item.id === id))

export function DropDemo({ lang, itemIds, highlightId }) {
  const items = itemIds ? itemIds.map((id) => ITEMS.find((item) => item.id === id)) : DEMO_ITEMS

  return (
    <div className="relative h-44 overflow-hidden" aria-hidden="true">
      {items.map((item, index) => (
        <div
          key={item.id}
          className={`absolute left-1/2 -translate-x-1/2 opacity-0 ${items.length === 1 ? 'animate-drop-solo' : 'animate-drop'} motion-reduce:top-2 motion-reduce:opacity-100 ${
            index > 0 ? 'motion-reduce:hidden' : ''
          }`}
          style={{ animationDelay: `${index * 1.2}s` }}
        >
          <ItemCard item={item} lang={lang} size="sm" />
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0">
        <BinStripe bins={BINS} highlightId={highlightId} />
      </div>
    </div>
  )
}
