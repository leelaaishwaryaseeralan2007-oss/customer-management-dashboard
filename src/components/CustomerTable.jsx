import { useContext } from "react";
import { CustomerContext } from "../context/CustomerContext";

function CustomerTable({ openEdit }) {
  const {
    customers,
    deleteCustomer,
    searchTerm,
  } = useContext(CustomerContext);

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="customer-table">
      <h2>Customer List</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredCustomers.length > 0 ? (
            filteredCustomers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>
                <td>{customer.status}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => openEdit(customer)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteCustomer(customer.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No customers found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CustomerTable;