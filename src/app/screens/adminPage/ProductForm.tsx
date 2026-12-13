import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Box, Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import { Link, useNavigate, useParams } from "react-router-dom";
import AdminService from "../../services/AdminService";
import { ProductFormInput } from "../../../lib/types/admin";
import {
  BrandLabel,
  CollectionLabel,
  ComponentLabel,
  ComponentType,
  ProductBrand,
  ProductCollection,
  ProductStatus,
  ProductStatusLabel,
} from "../../../lib/enums/product.enum";
import { imageUrl } from "../../../lib/config";
import {
  sweetErrorHandling,
  sweetTopSmallSuccessAlert,
} from "../../../lib/sweetAlert";

const MAX_IMAGES = 5;
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB, same as the backend
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

// Which parts of the "Build your own PC" page each category can have
const { MONITOR, KEYBOARD, MOUSE, ...insideParts } = ComponentType;
const PART_OPTIONS: Record<string, ComponentType[]> = {
  [ProductCollection.COMPONENT]: Object.values(insideParts),
  [ProductCollection.ACCESSORY]: [KEYBOARD, MOUSE],
  [ProductCollection.MONITOR]: [MONITOR],
};

// Which extra fields each PC part needs
const SOCKET_PARTS = ["CPU", "MOTHERBOARD"];
const RAM_PARTS = ["RAM", "MOTHERBOARD"];
const WATT_PARTS = ["CPU", "GPU", "PSU"];

interface NewImage {
  file: File;
  url: string; // for the preview
}

const emptyForm: ProductFormInput = {
  productName: "",
  productStatus: ProductStatus.PROCESS,
  productCollection: ProductCollection.GAMING_PC,
  productBrand: ProductBrand.ASUS_ROG,
  productPrice: "",
  productDiscount: "0",
  productLeftCount: "",
  productDesc: "",
  componentType: "",
  socket: "",
  ramType: "",
  wattage: "",
};

// /admin/products/new        -> add a product
// /admin/products/:productId -> edit it
export default function ProductForm() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [input, setInput] = useState<ProductFormInput>(emptyForm);
  const [keptImages, setKeptImages] = useState<string[]>([]); // already saved
  const [newImages, setNewImages] = useState<NewImage[]>([]); // chosen now
  const [loading, setLoading] = useState<boolean>(Boolean(productId));
  const [saving, setSaving] = useState<boolean>(false);

  // Fill the form when editing
  useEffect(() => {
    if (!productId) return;
    new AdminService()
      .getProducts()
      .then((products) => {
        const product = products.find((item) => item._id === productId);
        if (!product) return navigate("/admin/products", { replace: true });

        setInput({
          productName: product.productName,
          productStatus: product.productStatus,
          productCollection: product.productCollection,
          productBrand: product.productBrand,
          productPrice: String(product.productPrice),
          productDiscount: String(product.productDiscount ?? 0),
          productLeftCount: String(product.productLeftCount),
          productDesc: product.productDesc ?? "",
          componentType: product.componentType ?? "",
          socket: product.socket ?? "",
          ramType: product.ramType ?? "",
          wattage: String(product.wattage ?? ""),
        });
        setKeptImages(product.productImages);
        setLoading(false);
      })
      .catch(sweetErrorHandling);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  const imagesCount = keptImages.length + newImages.length;
  const part = input.componentType;
  const partOptions = PART_OPTIONS[input.productCollection] ?? [];
  const isPart = partOptions.some((item) => item === part);
  const needsSocket = isPart && SOCKET_PARTS.includes(part);
  const needsRam = isPart && RAM_PARTS.includes(part);
  const needsWatt = isPart && WATT_PARTS.includes(part);

  // One handler for all fields: the input's "name" is the field to change
  const inputHandler = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => setInput({ ...input, [e.target.name]: e.target.value });

  const imagesHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = ""; // the same file can be chosen again after removing it

    if (files.some((f) => !IMAGE_TYPES.includes(f.type) || f.size > MAX_SIZE)) {
      sweetErrorHandling("Only jpg, png or webp images up to 5 MB are allowed!");
      return;
    }
    if (imagesCount + files.length > MAX_IMAGES) {
      sweetErrorHandling(`A product can have up to ${MAX_IMAGES} images!`);
      return;
    }
    const images = files.map((file) => ({
      file: file,
      url: URL.createObjectURL(file),
    }));
    setNewImages([...newImages, ...images]);
  };

  const submitHandler = async (e: FormEvent) => {
    e.preventDefault();
    if (imagesCount === 0) {
      sweetErrorHandling("Add at least one image!");
      return;
    }

    // Fields that this product does not need are saved empty
    const product: ProductFormInput = {
      ...input,
      componentType: isPart ? part : "",
      socket: needsSocket ? input.socket : "",
      ramType: needsRam ? input.ramType : "",
      wattage: needsWatt ? input.wattage : "",
    };

    const files = newImages.map((image) => image.file);

    try {
      setSaving(true);
      const adminService = new AdminService();
      if (productId) {
        await adminService.updateProduct(productId, product, files, keptImages);
      } else {
        await adminService.createProduct(product, files);
      }
      navigate("/admin/products");
      sweetTopSmallSuccessAlert(productId ? "Saved" : "Product added", 1200);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err);
      setSaving(false);
    }
  };

  if (loading) return <Box className="page-loading" />;

  return (
    <form className="product-form" onSubmit={submitHandler}>
      <Link to="/admin/products" className="admin-back">
        <ArrowBackIcon fontSize="small" /> Products
      </Link>
      <h1 className="page-title">{productId ? "Edit product" : "Add product"}</h1>

      <Box className="form-images">
        {keptImages.map((image, index) => (
          <Box className="form-image" key={image}>
            <img src={imageUrl(image)} alt={`Product ${index + 1}`} />
            <button
              type="button"
              aria-label="Remove image"
              onClick={() =>
                setKeptImages(keptImages.filter((item) => item !== image))
              }
            >
              ×
            </button>
          </Box>
        ))}
        {newImages.map((image) => (
          <Box className="form-image" key={image.url}>
            <img src={image.url} alt={image.file.name} />
            <button
              type="button"
              aria-label="Remove image"
              onClick={() =>
                setNewImages(newImages.filter((item) => item !== image))
              }
            >
              ×
            </button>
          </Box>
        ))}
        {imagesCount < MAX_IMAGES && (
          <label className="form-image-add">
            <AddPhotoAlternateOutlinedIcon />
            Add images
            <input
              type="file"
              accept={IMAGE_TYPES.join(",")}
              multiple
              onChange={imagesHandler}
            />
          </label>
        )}
      </Box>
      <p className="form-hint">
        {imagesCount} of {MAX_IMAGES}. The first image is shown on the product card.
      </p>

      <Box className="form-grid">
        <label className="wide">
          Name
          <input
            className="admin-input"
            name="productName"
            value={input.productName}
            onChange={inputHandler}
            required
          />
        </label>
        <label>
          Category
          <select
            className="admin-input"
            name="productCollection"
            value={input.productCollection}
            onChange={inputHandler}
          >
            {Object.values(ProductCollection).map((item) => (
              <option key={item} value={item}>
                {CollectionLabel[item]}
              </option>
            ))}
          </select>
        </label>
        <label>
          Brand
          <select
            className="admin-input"
            name="productBrand"
            value={input.productBrand}
            onChange={inputHandler}
          >
            {Object.values(ProductBrand).map((item) => (
              <option key={item} value={item}>
                {BrandLabel[item]}
              </option>
            ))}
          </select>
        </label>

        {partOptions.length > 0 && (
          <label>
            Place in &quot;Build PC&quot;
            <select
              className="admin-input"
              name="componentType"
              value={isPart ? part : ""}
              onChange={inputHandler}
            >
              <option value="">Not used there</option>
              {partOptions.map((item) => (
                <option key={item} value={item}>
                  {ComponentLabel[item]}
                </option>
              ))}
            </select>
          </label>
        )}
        {needsSocket && (
          <label>
            Socket
            <input
              className="admin-input"
              name="socket"
              placeholder="AM5"
              value={input.socket}
              onChange={inputHandler}
              required
            />
          </label>
        )}
        {needsRam && (
          <label>
            Memory type
            <select
              className="admin-input"
              name="ramType"
              value={input.ramType}
              onChange={inputHandler}
              required
            >
              <option value="">Choose</option>
              <option value="DDR4">DDR4</option>
              <option value="DDR5">DDR5</option>
            </select>
          </label>
        )}
        {needsWatt && (
          <label>
            {part === ComponentType.PSU ? "Power it gives (W)" : "Power it uses (W)"}
            <input
              className="admin-input"
              type="number"
              min="1"
              step="1"
              name="wattage"
              value={input.wattage}
              onChange={inputHandler}
              required
            />
          </label>
        )}

        <label>
          Price ($)
          <input
            className="admin-input"
            type="number"
            min="0"
            step="0.01"
            name="productPrice"
            value={input.productPrice}
            onChange={inputHandler}
            required
          />
        </label>
        <label>
          Discount (%)
          <input
            className="admin-input"
            type="number"
            min="0"
            max="90"
            step="1"
            name="productDiscount"
            value={input.productDiscount}
            onChange={inputHandler}
            required
          />
        </label>
        <label>
          Pieces in stock
          <input
            className="admin-input"
            type="number"
            min="0"
            step="1"
            name="productLeftCount"
            value={input.productLeftCount}
            onChange={inputHandler}
            required
          />
        </label>
        <label>
          Status
          <select
            className="admin-input"
            name="productStatus"
            value={input.productStatus}
            onChange={inputHandler}
          >
            {Object.values(ProductStatus).map((item) => (
              <option key={item} value={item}>
                {ProductStatusLabel[item]}
              </option>
            ))}
          </select>
        </label>
        <label className="wide">
          Description
          <textarea
            className="admin-input"
            name="productDesc"
            value={input.productDesc}
            onChange={inputHandler}
          />
        </label>
      </Box>

      <Box className="form-actions">
        <Button component={Link} to="/admin/products" color="inherit">
          Cancel
        </Button>
        <Button
          type="submit"
          variant="contained"
          color="secondary"
          disabled={saving}
        >
          {productId ? "Save changes" : "Add product"}
        </Button>
      </Box>
    </form>
  );
}
