import { Input } from "./components/forms/Input.jsx";
import { Checkbox } from "./components/forms/Checkbox.jsx";
import { ProductCategoryRow } from "./components/products/ProductCategoryRow.jsx";
import { ProductRow } from "./components/products/ProductRow.jsx";
import { useState } from "react";

const PRODUCTS = [
    { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
    { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
    { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
    { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
    { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
    { category: "Vegetables", price: "$1", stocked: true, name: "Peas" },
];

function App() {
    const [showStockedOnly, setShowStockedOnly] = useState(false);
    const [search, setSearch] = useState("");

    const visibleProducts = PRODUCTS.filter((product) => {
        if (showStockedOnly && !product.stocked) return false;
        if (
            search &&
            !product.name.toLowerCase().includes(search.toLowerCase())
        )
            return false;
        return true;
    });

    return (
        <div className="container my-4">
            <h1 className="mb-4 text-primary">Liste de Produits</h1>
            <SearchBar
                search={search}
                onSearchChange={setSearch}
                showStockedOnly={showStockedOnly}
                onStockedOnlyChange={setShowStockedOnly}
            />
            <ProductTable products={visibleProducts} />
        </div>
    );
}

function SearchBar({
    showStockedOnly,
    onStockedOnlyChange,
    search,
    onSearchChange,
}) {
    return (
        <div className="mb-4 p-3 bg-light rounded shadow-sm">
            <Input
                value={search}
                onChange={onSearchChange}
                placeholder="Rechercher un produit..."
            />
            <Checkbox
                id="stocked"
                checked={showStockedOnly}
                onChange={onStockedOnlyChange}
                label="N'afficher que les produits en stock"
            />
        </div>
    );
}

function ProductTable({ products }) {
    const rows = [];
    let lastCategory = null;

    for (let product of products) {
        if (product.category !== lastCategory) {
            rows.push(
                <ProductCategoryRow
                    key={product.category}
                    name={product.category}
                />
            );
        }
        lastCategory = product.category;
        rows.push(<ProductRow product={product} key={product.name} />);
    }

    return (
        <div className="table-responsive shadow-sm rounded">
            <table className="table table-striped table-hover mb-0">
                <thead className="table-primary">
                    <tr>
                        <th>Nom</th>
                        <th>Prix</th>
                    </tr>
                </thead>
                <tbody>{rows}</tbody>
            </table>
        </div>
    );
}

export default App;
