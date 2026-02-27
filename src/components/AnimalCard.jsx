export function AnimalCard({ animal }) {
  return (
    <div className="col">
      <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden">
        <img
          src={animal.imagen}
          className="card-img-top"
          alt={animal.nombre}
          style={{ height: "220px", objectFit: "cover" }}
          onError={(e) => {
            e.target.onerror = null; 
            e.target.style.display = "none"; 
          }}
        />
        <div className="card-body text-center px-3 py-3">
          <h5 className="card-title text-primary fw-bold mb-2">{animal.nombre}</h5>
          <p className="card-text text-muted small">{animal.info}</p>
        </div>
      </div>
    </div>
  );
}
