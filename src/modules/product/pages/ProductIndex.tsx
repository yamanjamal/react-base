import AddIcon from "@mui/icons-material/Add";
import { Box, Button, TablePagination, Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { _ProductService } from "services/product/product.query.service";
import { ProductsTable } from "../components/ProductIndex/ProductsTable";

const ProductIndex = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(2);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };


  // url search params or what ever 
  const params: any = {};

  const { data, isLoading } = _ProductService.index().useQuery(params)
  const invalidate = _ProductService.index().invalidate


  const { mutate: deleteProduct } = _ProductService.destroy().useMutation('productId', {
    onSuccess(data, variables, context) {
      toast.success("Deleted Successfully");
      invalidate();
    },
  })


  const { mutate: updateProduct } = _ProductService.update().useMutation('productId', {
    onSuccess: () => {
      toast.success("Project updated successfully");
      invalidate();
    },
  })

  const { mutate: createProduct } = _ProductService.store().useMutation({
    onSuccess: () => {
      toast.success("Project updated successfully");
      invalidate();
    },
  })




  return (
    <div>
      <Box
        className=" flex justify-between  items-center "
        style={{ borderRadius: "15px 15px 0 0" }}
        sx={{ backgroundColor: (t) => t.palette.primary.main, px: 3, py: 0.5 }}
      >
        <Typography variant="subtitle1" color="white">
          Manage Products
        </Typography>

        <Button
          onClick={() => navigate(`create`)}
          endIcon={<AddIcon />}
          variant="outlined"
        >
          Create Product
        </Button>
      </Box>
      <div
        className="shadow  pt-9 px-5"
        style={{ borderRadius: "0 0 15px 15px" }}
      >
        <Typography variant="subtitle1" color="primary">
          Products List
        </Typography>

        <div className=" pt-4  flex flex-col items-end">
          <ProductsTable />

          <TablePagination
            component="div"
            count={100}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductIndex;
