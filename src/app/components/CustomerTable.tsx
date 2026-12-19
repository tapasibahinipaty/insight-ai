
"use client";

import { useState, useEffect } from "react";
import { createClient } from "../lib/supabase-browser";

type Customer = {
  id: string;
  name: string;
  email: string;
  status: string;
  created_at: string;
};

export default function CustomerTable() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("Active");
  const [isSaving, setIsSaving] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const supabase = createClient();

useEffect(() => {
  const supabase = createClient();

  async function fetchCustomers() {
    setIsLoading(true);

    const { data, error } = await supabase
      .from("customers")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching customers:", error.message);
      setErrorMessage("Unable to load customers. Please try again.");
    } else {
      setCustomers(data || []);
      setErrorMessage("");
    }

    setIsLoading(false);
  }

  fetchCustomers();
}, []);

  async function handleAddCustomer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSaving(true);
    setFormMessage("");

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setFormMessage("Please log in again to add a customer.");
      setIsSaving(false);
      return;
    }

    const { data, error } = await supabase
      .from("customers")
      .insert({
        name: name.trim(),
        email: email.trim(),
        status,
        user_id: user.id,
      })
      .select("*")
      .single();

    if (error) {
      console.error("Error adding customer:", error.message);
      setFormMessage("Unable to add customer. Please try again.");
      setIsSaving(false);
      return;
    }

    setCustomers((previous) => [data, ...previous]);
    setName("");
    setEmail("");
    setStatus("Active");
    setShowForm(false);
    setFormMessage("");
    setIsSaving(false);
  }

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || customer.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="bg-white p-6 rounded-xl shadow mt-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-xl font-bold text-gray-900">
          Customers
        </h2>

        <button
          onClick={() => {
            setShowForm(!showForm);
            setFormMessage("");
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          {showForm ? "Cancel" : "+ Add Customer"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAddCustomer}
          className="mt-5 p-4 border border-gray-200 rounded-lg space-y-3"
        >
          <h3 className="font-semibold text-gray-900">
            Add New Customer
          </h3>

          <input
            type="text"
            placeholder="Customer name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="border border-gray-300 rounded-lg px-4 py-2 w-full text-gray-900"
          />

          <input
            type="email"
            placeholder="Customer email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border border-gray-300 rounded-lg px-4 py-2 w-full text-gray-900"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full text-gray-700"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          {formMessage && (
            <p className="text-sm text-red-600">{formMessage}</p>
          )}

          <button
            type="submit"
            disabled={isSaving}
            className="bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg"
          >
            {isSaving ? "Saving..." : "Save Customer"}
          </button>
        </form>
      )}

      <div className="flex flex-col md:flex-row gap-3 mt-4">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-80 text-gray-900"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700"
        >
          <option value="All">All Customers</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="overflow-x-auto mt-6">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-500 text-sm">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Status</th>
              <th className="p-3">Registration Date</th>
            </tr>
          </thead>

          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-500">
                  Loading customers...
                </td>
              </tr>
            )}

            {errorMessage && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-red-600">
                  {errorMessage}
                </td>
              </tr>
            )}

            {!isLoading &&
              !errorMessage &&
              filteredCustomers.map((customer) => (
                <tr key={customer.id} className="border-b text-gray-700">
                  <td className="p-3 font-medium">{customer.name}</td>
                  <td className="p-3">{customer.email}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        customer.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>
                  <td className="p-3">
                    {new Date(customer.created_at).toLocaleDateString("en-IN")}
                  </td>
                </tr>
              ))}

            {!isLoading &&
              !errorMessage &&
              filteredCustomers.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-4 text-center text-gray-500">
                    No customers found.
                  </td>
                </tr>
              )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
