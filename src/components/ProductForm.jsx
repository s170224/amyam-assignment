import { useState, useEffect } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";

const ProductForm = ({ product = null, onSave, onCancel }) => {
  const [form, setForm] = useState({
    name: "", price: "", category: "", stock: "", description: "", isActive: true
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || "",
        price: product.price ?? "",
        category: product.category || "",
        stock: product.stock ?? "",
        description: product.description || "",
        isActive: product.isActive ?? true,
      });
    } else {
      setForm({ name: "", price: "", category: "", stock: "", description: "", isActive: true });
    }
    setErrors({});
  }, [product]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.price || isNaN(form.price)) e.price = "Valid price required";
    if (!form.category.trim()) e.category = "Category is required";
    if (form.stock !== "" && isNaN(form.stock)) e.stock = "Stock must be a number";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({
      ...form,
      id: product?.id,
      price: Number(form.price),
      stock: form.stock === "" ? 0 : Number(form.stock),
      isActive: !!form.isActive,
    });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Row className="g-3">
        <Col md={8}>
          <Form.Group>
            <Form.Label>Name</Form.Label>
            <Form.Control
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              isInvalid={!!errors.name}
            />
            <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group>
            <Form.Label>Price (₹)</Form.Label>
            <Form.Control
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              isInvalid={!!errors.price}
            />
            <Form.Control.Feedback type="invalid">{errors.price}</Form.Control.Feedback>
          </Form.Group>
        </Col>
      </Row>

      <Row className="g-3 mt-2">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Category</Form.Label>
            <Form.Control
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              isInvalid={!!errors.category}
            />
            <Form.Control.Feedback type="invalid">{errors.category}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={3}>
          <Form.Group>
            <Form.Label>Stock</Form.Label>
            <Form.Control
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              isInvalid={!!errors.stock}
            />
            <Form.Control.Feedback type="invalid">{errors.stock}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={3}>
          <Form.Group>
            <Form.Label>Active</Form.Label>
            <Form.Select
              value={form.isActive ? "true" : "false"}
              onChange={(e) => setForm({ ...form, isActive: e.target.value === "true" })}
            >
              <option value="true">Yes</option>
              <option value="false">No</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mt-3">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </Form.Group>

      <div className="mt-4 d-flex justify-content-end gap-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" type="submit">Save</Button>
      </div>
    </Form>
  );
}

export default ProductForm