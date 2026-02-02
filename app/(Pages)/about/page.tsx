"use client";

import { useEffect, useState } from "react";
import { assets as mockAssets } from "../../data/mockAssets";
import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/table";

type Asset = {
  id: number;
  name: string;
  symbol: string;
  price: number;
  change: number;
};

export default function AboutPage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "price" | "change">("name");
  const [loading, setLoading] = useState(true);

  //////////////////////// INIT DATA ///////////////
  useEffect(() => {
    setTimeout(() => { // Simulate loading delay
      setAssets(mockAssets);
      setLoading(false);
    }, 1000); // 1 ثانية
  }, []);

  ///////////////////////////////////  UPDATE every 10 seconds ///////////////////
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets((prevAssets) =>
        prevAssets.map((a) => {
          const randomChange = parseFloat((Math.random() * 10 - 5).toFixed(2));
          const newPrice = parseFloat((a.price * (1 + randomChange / 100)).toFixed(2));
          return { ...a, price: newPrice, change: randomChange };
        })
      );
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  ////////////////////////////// FILTER + SORT //////////////////////////////////
  const visibleAssets = assets
    .filter(
      (a) =>
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.symbol.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "price") return b.price - a.price;
      if (sortBy === "change") return b.change - a.change;
      return 0;
    });

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl text-center text-green-500 font-bold">LOOKIAlY</h1>

      {/* SEARCH + SORT */}
      <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
        <div className="flex items-center border pl-3 gap-2 bg-white border-gray-500/30 h-12 rounded-md w-full">
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="m15.75 15.75-3.262-3.262M14.25 8.25a6 6 0 1 1-12 0 6 6 0 0 1 12 0"
              stroke="#6b8072"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <input
            type="text"
            placeholder="Search by name or symbol"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-full outline-none text-gray-500 placeholder-gray-500 text-sm"
          />
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="h-12 px-3 border border-gray-500/30 rounded-md text-sm bg-white"
        >
          <option value="name">Sort by Name</option>
          <option value="price">Sort by Price</option>
          <option value="change">Sort by Change</option>
        </select>
      </div>

      {/* TABLE BOX */}
      <div className="bg-white/5 border border-gray-300/20 rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            ////////////////////////// Spinner ///////////////////
            <div className="flex justify-center items-center h-40">
              <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <Table removeWrapper aria-label="Assets Table" className="min-w-[600px] border-collapse">
              <TableHeader>
                <TableColumn className="bg-gray-100 text-green-600 text-sm font-semibold py-2">
                  NAME
                </TableColumn>
                <TableColumn className="bg-gray-100 text-green-600 text-sm font-semibold py-2">
                  SYMBOL
                </TableColumn>
                <TableColumn className="bg-gray-100 text-green-600 text-sm font-semibold py-2">
                  PRICE
                </TableColumn>
                <TableColumn className="bg-gray-100 text-green-600 text-sm font-semibold py-2">
                  CHANGE
                </TableColumn>
              </TableHeader>
              <TableBody>
                {visibleAssets.map((a) => (
                  <TableRow
                    key={a.id}
                    className="border-t border-gray-200/20 text-center"
                  >
                    <TableCell className="bg-gray-50/60">{a.name}</TableCell>
                    <TableCell className="bg-gray-50/60">{a.symbol}</TableCell>
                    <TableCell className="bg-gray-50/60">${a.price}</TableCell>
                    <TableCell
                      className={`bg-gray-50/60 font-medium ${
                        a.change >= 0 ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      {a.change}%
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </div>
    </div>
  );
}
