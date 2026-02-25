export const createDocument = async <T>(collectionName: string, data: T): Promise<T & { id: string }> => {
  
  return { ...data, id: "mock_id" };
};

export const getAllDocuments = async <T>(collectionName: string): Promise<T[]> => {
  return []; 
};

export const getDocumentById = async <T>(collectionName: string, id: string): Promise<T | null> => {
  return null; 
};

export const updateDocument = async <T>(collectionName: string, id: string, data: Partial<T>): Promise<T> => {
  return { ...data } as T; 
};

export const deleteDocument = async (collectionName: string, id: string): Promise<void> => {
  return; 
};