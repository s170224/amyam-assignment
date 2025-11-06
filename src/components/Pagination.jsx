import { Pagination } from "react-bootstrap";

const PaginationComp = ({ current = 1, totalPages = 1, onPageChange }) => {
  if (totalPages <= 1) return null;

  const items = [];
  const delta = 1;
  const left = Math.max(1, current - delta);
  const right = Math.min(totalPages, current + delta);

  if (left > 1) items.push(1);
  if (left > 2) items.push("ellipsis-start");
  for (let i = left; i <= right; i++) items.push(i);
  if (right < totalPages - 1) items.push("ellipsis-end");
  if (right < totalPages) items.push(totalPages);

  return (
    <Pagination className="justify-content-center">
      <Pagination.First onClick={() => onPageChange(1)} disabled={current === 1} />
      <Pagination.Prev onClick={() => onPageChange(current - 1)} disabled={current === 1} />
      {items.map((p, i) =>
        p === "ellipsis-start" || p === "ellipsis-end" ? (
          <Pagination.Ellipsis key={p} />
        ) : (
          <Pagination.Item
            key={p}
            active={p === current}
            onClick={() => onPageChange(p)}
          >
            {p}
          </Pagination.Item>
        )
      )}
      <Pagination.Next onClick={() => onPageChange(current + 1)} disabled={current === totalPages} />
      <Pagination.Last onClick={() => onPageChange(totalPages)} disabled={current === totalPages} />
    </Pagination>
  );
}

export default PaginationComp