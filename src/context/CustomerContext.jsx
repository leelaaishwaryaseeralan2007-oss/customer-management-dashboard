import { createContext, useState, useEffect } from "react";
import api from "../services/api";

// Create Context
export const CustomerContext = createContext();

// Provider Component
function CustomerProvider({ children }) {
  // Customer State
  const [customers, setCustomers] = useState([]);

  // Search State
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch customers when app loads
  useEffect(() => {
    fetchCustomers();
  }, []);

  // Get customers from API
  const fetchCustomers = async () => {
    try {
      const response = await api.get("/users");

      const formattedCustomers = response.data.map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        status: "Active",
      }));

      setCustomers(formattedCustomers);
    } catch (error) {
      console.error("Error fetching customers:", error);
    }
  };

  // Add Customer
  const addCustomer = (customer) => {
    setCustomers((prevCustomers) => [...prevCustomers, customer]);
  };

  // Delete Customer
  const deleteCustomer = (id) => {
    setCustomers((prevCustomers) =>
      prevCustomers.filter((customer) => customer.id !== id)
    );
  };

  // Update Customer
  const updateCustomer = (updatedCustomer) => {
    setCustomers((prevCustomers) =>
      prevCustomers.map((customer) =>
        customer.id === updatedCustomer.id
          ? updatedCustomer
          : customer
      )
    );
  };

  return (
    <CustomerContext.Provider
      value={{
        customers,
        addCustomer,
        deleteCustomer,
        updateCustomer,
        searchTerm,
        setSearchTerm,
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
}

export default CustomerProvider;