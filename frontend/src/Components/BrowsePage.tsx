import useProducts from "../hooks/useProdects";
import ItemsContainer from "./ItemsContainer";
import NavBar from "./NavBar";

export default function BrowsePage() {
  const { products } = useProducts();

  return (
    <div>
      <NavBar />
      <h1>Browse Products</h1>
      <ItemsContainer products={products} mode="public" />
    </div>
  );
}
