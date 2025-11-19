
import SingleBook from "./SingleBook";
import { Row, Col } from "react-bootstrap";

const BookList = ({ books }) => {
  return (
    <Row>
      {books.map((book) => (
        <Col key={book.id || book.title} sm={12} md={6} lg={4}>
          <SingleBook book={book} />
        </Col>
      ))}
    </Row>
  );
};

export default BookList;
