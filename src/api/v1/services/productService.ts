import {
  createDocument,
  getAllDocuments,
  getDocumentById,
  updateDocument,
  deleteDocument,
} from "../repositories/firestoreRepository";

import { Product } from "../models/productModel";

const COLLECTION_NAME = "products";

// Service functions
export const getAllProductsService = async (): Promise<Product[]> => {
  return await getAllDocuments<Product>(COLLECTION_NAME);
};

export const getProductByIdService = async (id: string): Promise<Product | null> => {
  return await getDocumentById<Product>(COLLECTION_NAME, id);
};

export const createProductService = async (data: Product): Promise<Product> => {
  return await createDocument<Product>(COLLECTION_NAME, data);
};

export const updateProductService = async (id: string, data: Partial<Product>): Promise<Product> => {
  return await updateDocument<Product>(COLLECTION_NAME, id, data);
};

export const deleteProductService = async (id: string): Promise<boolean> => {
  const product = await getDocumentById<Product>(COLLECTION_NAME, id);
  if (!product) return false;

  await deleteDocument(COLLECTION_NAME, id);
  return true;
};