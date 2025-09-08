/**
 * Ligne de tableau avec nom de la catégorie
 *
 * @param {string} name
 */
export function ProductCategoryRow({ name }) {
    return (
        <tr className="table-secondary">
            <td colSpan={2} className="fw-bold">
                {name}
            </td>
        </tr>
    );
}
