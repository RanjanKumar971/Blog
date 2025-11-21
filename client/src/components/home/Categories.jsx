import {
  Button,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";

import { Link, useSearchParams } from "react-router-dom";

import { categories } from "../../constraints/data";

const StyledTable = styled(Table)`
  border: 1px solid rgba(224, 224, 224, 1);
`;

const StyleButton = styled(Button)`
  margin: 20px;
  width: 85%;
  background: #6495ed;
  color: #fff;
  text-decoration: none;
`;

const Stylelink = styled(Link)`
  text-decoration: none;
  color: inherit;
`;

const Categories = () => {
  const [serarchParams] = useSearchParams();
  const category = serarchParams.get("category");

  return (
    <>
      <Link
        to={`/create?category=${category || ""}`}
        style={{ textDecoration: "none" }}
      >
        <StyleButton variant="contained">Create Blog</StyleButton>
      </Link>

      <StyledTable>
        <TableHead>
          <TableRow>
            <TableCell>
              <Stylelink to={"/"}>All Categories</Stylelink>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {categories.map((category) => (
            <TableRow key={category.id}>
              <TableCell>
                <Stylelink to={`/?category=${category.type}`}>
                  {category.type}
                </Stylelink>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </StyledTable>
    </>
  );
};

export default Categories;
