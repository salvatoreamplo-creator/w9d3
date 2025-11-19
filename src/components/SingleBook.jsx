import { Card } from "react-bootstrap";
import fantasy from '../data/fantasy.json';

    const SingleBook = () => {
  const book = fantasy[0]; 

  return (
    <Card>
      <Card.Img variant="top" src={book.img} alt={book.title} />
      <Card.Body>
        <Card.Title>{book.title}</Card.Title>
      </Card.Body>
    </Card>
  );
};

export default SingleBook;
