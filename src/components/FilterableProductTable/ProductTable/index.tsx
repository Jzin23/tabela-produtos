import { JSX } from "react";
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Tag } from "primereact/tag";

interface Product {
  name: string;
  price: string;
  category: string;
  stocked: boolean;
}

interface DataTableProps {
  products: Product[];
  filterText: string;
  inStockOnly: boolean;
}

export default function ProductTable({
  products,
  filterText,
  inStockOnly
}: DataTableProps) {

  const filteredProducts = products.filter(product => {
    if (
      product.name.toLowerCase().indexOf(filterText.toLowerCase()) === -1
    ) return false;

    if (inStockOnly && !product.stocked) return false;

    return true;
  });

  const nameBodyTemplate = (product: Product) => (
    product.stocked
      ? product.name
      : <span style={{ color: 'red' }}>{product.name}</span>
  );

  const getSeverity = (value: boolean) => {
    switch (value) {
      case true:
        return 'success';

      case false:
        return 'danger';

      default:
        return null;
    }
  }

  const statusBodyTemplate = (rowData: Product) => {
    return <Tag value={ (rowData.stocked === true ? 'Em estoque' : "Sem estoque")} severity={getSeverity(rowData.stocked)} ></Tag>
  }

  return (
    <div className="card p-fluid">
      <DataTable
        value={filteredProducts}
        tableStyle={{ minWidth: '50rem' }}
        stripedRows
        dataKey="id"
      >
        <Column field="name" header="Nome" body={nameBodyTemplate} />
        <Column field="price" header="Preço" />
        <Column field="category" header="Categoria" />
        <Column field="stocked" header="Em estoque" body={statusBodyTemplate} />
      </DataTable>
    </div >
  );
}
