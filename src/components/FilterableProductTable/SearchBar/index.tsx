import React from "react";
import { startTransition, useState } from "react";
import ProductTable from "../ProductTable"
import { InputText } from 'primereact/inputtext';
import { Checkbox } from 'primereact/checkbox';
import 'primeflex/primeflex.css';
import { Toolbar } from "primereact/toolbar";
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon'
import { SplitButton } from "primereact/splitbutton";


interface SerachProps {
    filterText: string,
    inStockOnly: boolean,
    onFilterTextChange: (value: string) => void,
    onInStockOnlyChange: (value: boolean) => void
}

interface Product {
    name: string;
    price: string;
    category: string;
    stocked: boolean;
}

interface FilterableProductTableProps {
    products: Product[];
}

function SearchBar({
    filterText,
    inStockOnly,
    onFilterTextChange,
    onInStockOnlyChange
}: SerachProps) {

    const centerContent = (
        <IconField iconPosition="left" >
            <InputIcon className="pi pi-search" />
            <InputText
                type="text"
                value={filterText}
                placeholder="Search..."
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => onFilterTextChange(e.target.value)}
            />
        </IconField>
    )

    const endContent = (
        <React.Fragment >
            <div className="flex align-items-center gap-1">
                <Checkbox
                    inputId="stock"
                    checked={inStockOnly}
                    onChange={(e) => onInStockOnlyChange(e.checked!)}
                />
                <span>Mostrar apenas produtos em estoque</span>
            </div>
        </React.Fragment>
    )

    return (
        <div className="card mb-4">
            <Toolbar center={centerContent} end={endContent} />
        </div>
    )
}

export default function FilterableProductTable({ products }: FilterableProductTableProps) {
    const [filterText, setFilterText] = useState<string>("");
    const [inStockOnly, setInStockOnly] = useState(false);

    return (
        <div className="flex flex-column gap-4">
            <SearchBar
                filterText={filterText}
                inStockOnly={inStockOnly}
                onFilterTextChange={setFilterText}
                onInStockOnlyChange={setInStockOnly}
            />
            <ProductTable
                products={products}
                filterText={filterText}
                inStockOnly={inStockOnly}
            />
        </div>
    );
}