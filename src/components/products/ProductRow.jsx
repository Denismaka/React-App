/**
 * Ligne produit dans un tableau à 2 colonnes (nom / prix)
 *
 * @param {{name: string, stocked: boolean, price: string}} product
 */
export function ProductRow({ product }) {
    return (
        <tr className={product.stocked ? "" : "text-danger"}>
            <td>{product.name}</td>
            <td>{product.price}</td>
        </tr>
    );
}
