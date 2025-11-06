import { Table, Button, Badge } from "react-bootstrap";

const ProductList = ({ products = [], onEdit }) => {
  return (
    <div className="table-responsive">
      <Table hover className="align-middle">
      <thead className="bg-primary ">
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Category</th>
          <th className="text-end">Price</th>
          <th className="text-end">Stock</th>
          <th>Status</th>
          <th>Description</th>
          <th className="text-center">Action</th>
        </tr>
      </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan={8} className="text-center py-5 text-muted">
                <h5>No products found</h5>
              </td>
            </tr>
          ) : (
            products.map((p) => (
              <tr key={p.id}>
                <td><strong>{p.id}</strong></td>
                <td><strong>{p.name}</strong></td>
                <td>
                  <Badge bg="secondary">{p.category}</Badge>
                </td>
                <td className="text-end fw-bold text-danger">₹{p.price}</td>
                <td className="text-end">{p.stock}</td>
                <td>
                  <Badge bg={p.isActive ? "success" : "secondary"}>
                    {p.isActive ? "Active" : "Inactive"}
                  </Badge>
                </td>
                <td style={{ maxWidth: "280px" }} className="text-muted small">
                  {p.description}
                </td>
                <td className="text-center">
                  <Button size="sm" variant="outline-primary" onClick={() => onEdit(p)}>
                    Edit
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default ProductList;