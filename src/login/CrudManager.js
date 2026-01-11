import React, { useState } from "react";

function CrudManager({ products, onAdd, onUpdate, onDelete }) {
  // Estados para el formulario de creación
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newImage, setNewImage] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newIsFeatured, setNewIsFeatured] = useState(false);

  // Estados para la edición
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editIsFeatured, setEditIsFeatured] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;

    onAdd({
      name: newName,
      price: newPrice || "$0.00",
      description: newDescription,
      imageUrl: newImage || "/images/default.jpg", // Imagen por defecto si no se provee
      isFeatured: newIsFeatured,
    });

    setNewName("");
    setNewPrice("");
    setNewDescription("");
    setNewImage("");
    setNewIsFeatured(false);
  };

  const startEditing = (product) => {
    setEditingId(product.id);
    setEditName(product.name);
    setEditPrice(product.price);
    setEditDescription(product.description || "");
    setEditIsFeatured(product.isFeatured || false);
  };

  const saveUpdate = (id) => {
    onUpdate({
      id,
      name: editName,
      price: editPrice,
      description: editDescription,
      // Mantenemos la imagen original por simplicidad en la edición rápida
      imageUrl: products.find((p) => p.id === id).imageUrl,
      isFeatured: editIsFeatured,
    });
    setEditingId(null);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Gestión de Productos (CRUD)</h2>

      {/* Formulario de Creación */}
      <div className="card mb-4 p-3">
        <h5>Agregar Nuevo Producto</h5>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="Nombre del producto"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
              />
            </div>
            <div className="col-md-2">
              <input
                type="text"
                className="form-control"
                placeholder="Precio (ej: $100)"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="URL o /images/headphone.jpg"
                value={newImage}
                onChange={(e) => setNewImage(e.target.value)}
              />
            </div>
            <div className="col-md-12">
              <input
                type="text"
                className="form-control"
                placeholder="Pequeña descripción del producto"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
              />
            </div>
            <div className="col-md-2 d-flex align-items-center">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="featuredCheck"
                  checked={newIsFeatured}
                  onChange={(e) => setNewIsFeatured(e.target.checked)}
                />
                <label
                  className="form-check-label small"
                  htmlFor="featuredCheck"
                >
                  Destacado
                </label>
              </div>
            </div>
            <div className="col-md-2">
              <button className="btn btn-primary w-100" type="submit">
                Agregar
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Lista de Productos */}
      <ul className="list-group">
        {products &&
          products.map((product) => (
            <li
              key={product.id}
              className="list-group-item d-flex flex-column flex-md-row justify-content-between align-items-center gap-3"
            >
              {editingId === product.id ? (
                <div className="d-flex flex-column flex-md-row gap-2 w-100">
                  <input
                    type="text"
                    className="form-control"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Desc."
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                  />
                  <input
                    type="text"
                    className="form-control"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    style={{ maxWidth: "100px" }}
                  />
                  <div className="form-check d-flex align-items-center">
                    <input
                      className="form-check-input me-2"
                      type="checkbox"
                      checked={editIsFeatured}
                      onChange={(e) => setEditIsFeatured(e.target.checked)}
                    />
                    <label className="form-check-label small">Destacado</label>
                  </div>
                  <button
                    className="btn btn-success"
                    onClick={() => saveUpdate(product.id)}
                  >
                    Guardar
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => setEditingId(null)}
                  >
                    Cancelar
                  </button>
                </div>
              ) : (
                <>
                  <div className="d-flex align-items-center w-100">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      style={{
                        width: "40px",
                        height: "40px",
                        objectFit: "cover",
                        marginRight: "10px",
                        borderRadius: "4px",
                      }}
                    />
                    <div>
                      <strong>{product.name}</strong>
                      <span className="text-muted ms-2">({product.price})</span>
                      <p className="mb-0 text-muted small">
                        {product.description}
                      </p>
                      {product.isFeatured && (
                        <span className="badge bg-warning text-dark ms-2">
                          Destacado
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="d-flex gap-2 w-100 justify-content-md-end mt-2 mt-md-0">
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => startEditing(product)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => {
                        if (
                          window.confirm(
                            "¿Estás seguro de eliminar este producto?"
                          )
                        ) {
                          onDelete(product.id);
                        }
                      }}
                    >
                      Eliminar
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
      </ul>
    </div>
  );
}

export default CrudManager;
