import { Product } from "@/lib/db/collection/product";
import { connectToDB } from "@/lib/db/connectToDB";



export default async function Page() {
  await connectToDB();
  // add product to db
  const product = await Product.create({
    name: "product 1",
    price: 100
  })

  return (
    <div>
      <h1>Product Created {product.name}</h1>
    </div>
  )
}