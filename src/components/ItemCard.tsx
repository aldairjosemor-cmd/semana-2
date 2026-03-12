import { Item } from '../types';

/**
 * PROPS: ItemCard
 */
interface ItemCardProps {
  item: Item;
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
}

/**
 * COMPONENTE: ItemCard
 *
 * Tarjeta individual para mostrar un celular del inventario.
 */
const ItemCard: React.FC<ItemCardProps> = ({ item, onDelete, onEdit }) => {

  // ============================================
  // HANDLER: CONFIRMAR ELIMINACIÓN
  // ============================================

  const handleDelete = () => {
    if (window.confirm(`¿Eliminar "${item.name}" del inventario?`)) {
      onDelete(item.id);
    }
  };

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="item-card">

      {/* Información principal */}
      <div className="item-card__header">
        <h3 className="item-card__title">{item.name}</h3>

        {/* Estado de stock */}
        <span className={`badge badge--${item.stock > 0 ? 'success' : 'danger'}`}>
          {item.stock > 0 ? 'Disponible' : 'Agotado'}
        </span>
      </div>

      {/* Información detallada */}
      <div className="item-card__body">

        <p>
          <strong>Marca:</strong> {item.brand}
        </p>

        <p>
          <strong>Modelo:</strong> {item.model}
        </p>

        <p>
          <strong>Precio:</strong> ${item.price}
        </p>

        <p>
          <strong>Stock:</strong> {item.stock} unidades
        </p>

        <p>
          <strong>Garantía:</strong> {item.warranty ? 'Sí' : 'No'}
        </p>

      </div>

      {/* Acciones */}
      <div className="item-card__actions">

        <button
          className="btn btn-edit"
          onClick={() => onEdit(item.id)}
          aria-label={`Editar ${item.name}`}
        >
          ✏️ Editar
        </button>

        <button
          className="btn btn-delete"
          onClick={handleDelete}
          aria-label={`Eliminar ${item.name}`}
        >
          🗑️ Eliminar
        </button>

      </div>
    </div>
  );
};

export default ItemCard;