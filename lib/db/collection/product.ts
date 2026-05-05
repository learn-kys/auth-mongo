import { Schema, model, models, InferSchemaType } from 'mongoose';

const productSchema = new Schema({
  name: { type: String, required: true },
  price: Number
});


// Create the Type
export type IProduct = InferSchemaType<typeof productSchema>;

// Check if the model exists already, otherwise create it
export const Product = models.Product || model<IProduct>("Product", productSchema);
