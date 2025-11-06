import { Card, Row, Col, Button, Badge } from "react-bootstrap";

const ProductGrid = ({ products = [], onEdit }) => {
  return (
    <Row xs={1} sm={2} md={3} lg={4} className="g-4">
      {products.length === 0 ? (
        <Col>
          <div className="text-center py-5 text-muted">No products found.</div>
        </Col>
      ) : (
        products.map((p) => (
          <Col key={p.id}>
            <Card className="h-100 border-1 shadow-soft rounded-4 card-hover">
              <Card.Body className="d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <Card.Title className="mb-1 fs-6 text-primary">{p.name}</Card.Title>
                    <small className="text-bold"> {p.category}</small>
                  </div>
                  <div className="fw-bold text-success">₹{p.price}</div>
                </div>
                <Card.Text className="flex-grow-1 small text-secondary">
                  {p.description || "No description"}
                </Card.Text>
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <Badge bg={p.isActive ? "success" : "secondary"}>
                    {p.isActive ? "Active" : "Inactive"}
                  </Badge>
                  <Button size="sm" variant="outline-primary" onClick={() => onEdit(p)}>
                    Edit
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))
      )}
    </Row>
  );
};
export default ProductGrid;
