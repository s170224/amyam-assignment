import { useState, useEffect, useMemo, useRef } from "react";
import {Container, Row, Col, Button, InputGroup, FormControl, ToggleButtonGroup, 
    ToggleButton, Modal, Badge } from "react-bootstrap";
import PaginationComp from "./Pagination";
import ProductList from "./ProductList";
import ProductGrid from "./ProductGrid";
import ProductForm from "./ProductForm";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [view, setView] = useState("list");
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const timerRef = useRef(null);

  useEffect(() => {
    fetch("/products.json")
      .then((r) => r.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  
  useEffect(() => {
    setIsSearching(true);
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      console.log("SEARCH EXECUTED:", query.trim());
      setDebouncedQuery(query.trim());
      setIsSearching(false);
    }, 500);
  }, [query]);

  
  const filtered = useMemo(() => {
    if (!debouncedQuery) return products;
    const q = debouncedQuery.toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [products, debouncedQuery]);

  useEffect(() => setPage(1), [debouncedQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleSave = (data) => {
    if (data.id) {
      setProducts((prev) => prev.map((p) => (p.id === data.id ? data : p)));
    } else {
      const maxId = Math.max(...products.map((p) => p.id), 0);
      const newProduct = { ...data, id: maxId + 1, createdAt: new Date().toISOString() };
      setProducts((prev) => [newProduct, ...prev]);
    }
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleEdit = (p) => {
    setEditingProduct(p);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  return (
    <Container fluid className="min-vh-100 app-bg">
        <Container className="py-5">
            <Row className="align-items-center mb-4 text-white">
            <Col xs={12} md={4}>
                <h2 className="mb-1 fw-bold">Product Manager</h2>
                <p className="mb-0 opacity-75 small">Gamyam Infotech — React Assignment</p>
            </Col>

            <Col xs={12} md={8}>
                <Row className="g-3 align-items-center">
                <Col xs={12} lg={6}>
                    <InputGroup className="shadow-soft">
                    <FormControl
                        placeholder="Search products by name..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="border-0"
                        style={{ height: "48px" }}
                    />
                    </InputGroup>
                </Col>

                <Col xs={12} lg={6} className="text-lg-end">
                    <div className="d-flex justify-content-start justify-content-lg-end gap-3 flex-wrap">
                    <Button variant="light" className="fw-bold shadow-soft" onClick={handleAdd}>
                        + Add Product
                    </Button>
                    <ToggleButtonGroup type="radio" name="view" value={view} onChange={setView}>
                        <ToggleButton id="list" value="list" variant="outline-light" className="fw-bold">
                        List
                        </ToggleButton>
                        <ToggleButton id="grid" value="grid" variant="outline-light" className="fw-bold">
                        Grid
                        </ToggleButton>
                    </ToggleButtonGroup>
                    </div>
                </Col>
                </Row>
            </Col>
            </Row>

            <Row>
            <Col>
                <div
                className="bg-white rounded-4 shadow-soft"
                style={{
                    minHeight: "580px",
                    maxHeight: "620px",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                }}
                >
                <div style={{ flex: 1, overflow: "auto", padding: "1.5rem" }}>
                    {view === "list" ? (
                    <ProductList products={paginated} onEdit={handleEdit} />
                    ) : (
                    <ProductGrid products={paginated} onEdit={handleEdit} />
                    )}
                </div>

                <div className="border-top bg-light p-3">
                    <PaginationComp current={page} totalPages={totalPages} onPageChange={setPage} />
                </div>
                </div>
            </Col>
            </Row>
        </Container>
        <Modal show={showForm} onHide={() => { setShowForm(false); setEditingProduct(null); }} size="lg" centered>
            <Modal.Header closeButton className="bg-primary text-white">
            <Modal.Title>{editingProduct ? "Edit Product" : "Add New Product"}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
            <ProductForm
                product={editingProduct}
                onSave={handleSave}
                onCancel={() => { setShowForm(false); setEditingProduct(null); }}
            />
            </Modal.Body>
        </Modal>
    </Container>
    );
};

export default Home;