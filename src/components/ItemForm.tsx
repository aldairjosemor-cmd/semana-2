import { useState, useEffect } from 'react';
import { Item } from '../types';

/**
 * PROPS: ItemForm
 */
interface ItemFormProps {
  onAdd: (item: Omit<Item, 'id'>) => void;
  onUpdate: (id: number, updates: Partial<Item>) => void;
  editingItem?: Item;
  onCancelEdit: () => void;
}

/**
 * COMPONENTE: ItemForm
 *
 * Formulario para agregar o editar celulares del inventario
 */
const ItemForm: React.FC<ItemFormProps> = ({
  onAdd,
  onUpdate,
  editingItem,
  onCancelEdit,
}) => {

  // ============================================
  // ESTADO DEL FORMULARIO
  // ============================================

  const initialState = {
    name: '',
    brand: '',
    model: '',
    price: 0,
    stock: 0,
    warranty: false
  };

  const [formData, setFormData] = useState(initialState);

  // ============================================
  // EFECTO: PRE-LLENAR FORMULARIO AL EDITAR
  // ============================================

  useEffect(() => {
    if (editingItem) {
      const { id, ...rest } = editingItem;
      setFormData(rest);
    } else {
      setFormData(initialState);
    }
  }, [editingItem]);

  // ============================================
  // HANDLERS
  // ============================================

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: name === 'price' || name === 'stock' ? Number(value) : value
    });
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;

    setFormData({
      ...formData,
      [name]: checked
    });
  };

  // ============================================
  // VALIDACIÓN
  // ============================================

  const validate = (): boolean => {

    if (!formData.name.trim()) {
      alert('El nombre del dispositivo es requerido');
      return false;
    }

    if (!formData.brand.trim()) {
      alert('La marca es requerida');
      return false;
    }

    if (formData.price <= 0) {
      alert('El precio debe ser mayor a 0');
      return false;
    }

    if (formData.stock < 0) {
      alert('El stock no puede ser negativo');
      return false;
    }

    return true;
  };

  // ============================================
  // SUBMIT
  // ============================================

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    if (editingItem) {
      onUpdate(editingItem.id, formData);
      onCancelEdit();
    } else {
      onAdd(formData);
    }

    setFormData(initialState);
  };

  // ============================================
  // RENDER
  // ============================================

  return (
    <div className="form-container">
      <h2>{editingItem ? '✏️ Editar Celular' : '➕ Agregar Celular'}</h2>

      <form onSubmit={handleSubmit} className="item-form">

        {/* Nombre */}
        <div className="form-group">
          <label htmlFor="name">Nombre *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Ej: iPhone 14"
            required
          />
        </div>

        {/* Marca */}
        <div className="form-group">
          <label htmlFor="brand">Marca *</label>
          <input
            type="text"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            placeholder="Ej: Apple"
            required
          />
        </div>

        {/* Modelo */}
        <div className="form-group">
          <label htmlFor="model">Modelo</label>
          <input
            type="text"
            name="model"
            value={formData.model}
            onChange={handleChange}
            placeholder="Ej: Pro Max"
          />
        </div>

        {/* Precio */}
        <div className="form-group">
          <label htmlFor="price">Precio *</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        {/* Stock */}
        <div className="form-group">
          <label htmlFor="stock">Stock *</label>
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        {/* Garantía */}
        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="warranty"
              checked={formData.warranty}
              onChange={handleCheckboxChange}
            />
            Incluye garantía
          </label>
        </div>

        {/* Botones */}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingItem ? 'Actualizar' : 'Agregar'}
          </button>

          {editingItem && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                onCancelEdit();
                setFormData(initialState);
              }}
            >
              Cancelar
            </button>
          )}
        </div>

      </form>
    </div>
  );
};

export default ItemForm;