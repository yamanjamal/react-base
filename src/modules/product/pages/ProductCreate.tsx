import { Autocomplete, Button, TextField, Typography } from "@mui/material";

import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { _ProductService } from "services/product/product.query.service";
import * as yup from "yup";


const FormSchema = yup
  .object({
    title: yup.string().required().min(2).max(50),
    description: yup.string().required().min(2),
    type: yup.string().required(),
  })
  .required();

export type Form = yup.InferType<typeof FormSchema>;

const ProductCreate = () => {
  const navigate = useNavigate();

  const { register, handleSubmit, formState, control } = useForm<Form>({
    resolver: yupResolver(FormSchema),
  });
  const { errors } = formState;

  const { mutate: createProduct } = _ProductService.store().useMutation({
    onSuccess: () => {
      toast.success("Project updated successfully");
      navigate(-1);
    },
  })


  function onSubmit(input: Form) {
    createProduct(input);
  }

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="">
      <div className="box-style mb-20 pb-16 pt-6 rounded-t-2xl w-full">
        <Typography variant="h6" color="primary">
          Add Product
        </Typography>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-wraper mt-16">
            <div className="left-form">
              <Typography variant="h6" color="primary">
                Device Information
              </Typography>
            </div>
            <div className="right-form -mt-4">
              <div className="form-row">
                <div className="text-input-container w-5/12">
                  <TextField
                    error={!!errors.title?.message?.toString()}
                    {...register("title")}
                    label="Title *"
                    variant="standard"
                    helperText={
                      errors.title?.message?.toString() ?? "Enter title"
                    }
                  />
                </div>
              </div>
              <div className="form-row mt-10 ">
                <div className="text-input-container  w-5/12">
                  <Controller
                    control={control}
                    name="type"
                    render={({
                      field: { onChange, value, name },
                      fieldState: { error },
                    }) => (
                      <Autocomplete
                        size="small"
                        disableClearable
                        options={['hey', 'hoho', 'koko', 'lala']}
                        value={value ?? null}
                        onChange={(e, v) => {
                          onChange(v);
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            label={"Device Type*"}
                            variant="standard"
                            helperText={
                              error?.message?.toString() ?? `Enter Device Type`
                            }
                            error={!!error?.message}
                          />
                        )}
                      />
                    )}
                  />
                </div>
                <div className="text-input-container w-5/12">
                  <TextField
                    error={!!errors.description?.message?.toString()}
                    {...register("description")}
                    label="Description *"
                    variant="standard"
                    helperText={
                      errors.description?.message?.toString() ?? "Enter Description"
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-x-5 mt-20">
            <Button
              type="button"
              onClick={handleCancel}
              sx={{ paddingX: 7, paddingY: 1 }}
              variant="outlined"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              sx={{ paddingX: 7, paddingY: 1 }}
              variant="contained"
            >
              Add
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductCreate;
