import React from "react";
import {
    Table,
    TableHeader,
    TableBody,
    TableFooter,
    TableHead,
    TableRow,
    TableCell,
    TableCaption,
} from "./ui/table.tsx";

function formatAddress(address) {
    if (!address) return "";
    const { street, suite, city, zipcode } = address;
    return [street, suite, city, zipcode].filter(Boolean).join(", ");
}

export default function UsersTable({ users = [], onEdit, onDelete }) {
    return (
        <div className="p-4">
            <Table className="min-w-[820px] border-separate border-spacing-0 rounded-xl overflow-hidden">
                <TableCaption>Usuarios obtenidos de jsonplaceholder.typicode.com</TableCaption>
                <TableHeader>
                    <TableRow className="bg-muted/50">
                        <TableHead className="w-[32px]">#</TableHead>
                        <TableHead>Nombre</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Teléfono</TableHead>
                        <TableHead>Dirección</TableHead>
                        <TableHead className="text-right pr-3">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((u, idx) => (
                        <TableRow key={u.id}>
                            <TableCell className="text-muted-foreground">{idx + 1}</TableCell>
                            <TableCell className="font-medium">{u.name}</TableCell>
                            <TableCell>
                                <a className="text-blue-600 hover:underline" href={`mailto:${u.email}`}>{u.email}</a>
                            </TableCell>
                            <TableCell>
                                <a className="hover:underline" href={`tel:${u.phone}`}>{u.phone}</a>
                            </TableCell>
                            <TableCell className="text-pretty max-w-[480px]">{formatAddress(u.address)}</TableCell>
                            <TableCell className="text-right space-x-2 pr-3">
                                <button
                                    type="button"
                                    onClick={() => onEdit && onEdit(u)}
                                    className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-3 py-1.5 text-white text-xs font-medium shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    aria-label={`Editar ${u.name}`}
                                >
                                    Editar
                                </button>
                                <button
                                    type="button"
                                    onClick={() => onDelete && onDelete(u.id)}
                                    className="inline-flex items-center gap-1 rounded-md bg-red-600 px-3 py-1.5 text-white text-xs font-medium shadow hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400"
                                    aria-label={`Eliminar ${u.name}`}
                                >
                                    Eliminar
                                </button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
                <TableFooter>
                    <TableRow>
                        <TableCell colSpan={6} className="text-right">
                            Total: {users.length} usuarios
                        </TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    );
}
