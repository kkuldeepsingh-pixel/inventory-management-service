import { Request, Response } from "express";
import {
  getAllProductsService,
  getProductByIdService,
  createProductService,
  updateProductService,
  deleteProductService,
} from "../services/productService";
import { Product } from "../models/productModel";

export const getAllProducts = async (req: Request, res: Response) => {
  const products = await getAllProductsService();
  res.json({ message: "Products retrieved", count: products.length, data: products });
};

export const getProductById = async (req: Request<{ id: string }>, res: Response) => {
  const product = await getProductByIdService(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
};

export const createProduct = async (req: Request, res: Response) => {
  const newProduct: Product = {
    id: Date.now().toString(),
    ...req.body,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  const created = await createProductService(newProduct);
  res.status(201).json({ message: "Product created", data: created });
};

export const updateProduct = async (req: Request<{ id: string }>, res: Response) => {
  const updated = await updateProductService(req.params.id, req.body);
  if (!updated) return res.status(404).json({ message: "Product not found" });
  res.json({ message: "Product updated", data: updated });
};

export const deleteProduct = async (req: Request<{ id: string }>, res: Response) => {
  const deleted = await deleteProductService(req.params.id);

  if (!deleted) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(204).send();
};