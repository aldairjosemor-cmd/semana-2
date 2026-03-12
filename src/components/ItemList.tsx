import { Item } from '../types';
import ItemCard from './ItemCard';

/**
 * PROPS: ItemList
 */
interface ItemListProps {
  items: Item[];
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
}

/**
 * COMPONENTE: ItemList
 *
 * Renderiza la lista de celulares del inventario
 */
const ItemList: React.FC<ItemListProps> = ({ items, onDelete, onEdit }) => {

  // Manejar estado vacío
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>📭 No hay celulares en el inventario</p>
        <p className="empty-state__hint">
          Agrega el primer dispositivo usando el formulario
        </p>
      </div>
    );
  }

  // ============================================
  // RENDER: LISTA DE CELULARES
  // ============================================

  return (
    <div className="item-list">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default ItemList;