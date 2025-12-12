import { Navigate, Route, Routes } from "react-router-dom";
import ProductComponent from "./ProductComponent";
import { ProductCreate } from "./pages/ProductCreate";
import ProductIndex from "./pages/ProductIndex";
import { ProductShow } from "./pages/ProductShow";
import { ProductUpdate } from "./pages/ProductUpdate";

const ProductRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<ProductComponent></ProductComponent>}>
        <Route path="/" element={<ProductIndex />} />
        <Route path="/create" element={<ProductCreate />} />
        <Route path="/show/:id" element={<ProductShow />} />
        <Route path="/update/:id" element={<ProductUpdate />} />
      </Route>

      <Route path="/*" element={<Navigate to="/status/404" />} />
    </Routes>
  );
};

export default ProductRouting;
