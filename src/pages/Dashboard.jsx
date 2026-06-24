import { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DashboardCard from "../components/DashboardCard";
import SearchForm from "../components/SearchForm";
import CustomerTable from "../components/CustomerTable";
import CustomerModal from "../components/CustomerModal";

function Dashboard() {
  const [showModal, setShowModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  return (
    <div className="dashboard-container">

      <Navbar />

      <div className="layout">

        <Sidebar />

        <div className="main-content">

          <h1>Dashboard</h1>

          <DashboardCard />

          <div className="top-section">

            <SearchForm />

            <button
              className="add-btn"
              onClick={() => {
                setSelectedCustomer(null);
                setShowModal(true);
              }}
            >
              + Add Customer
            </button>

          </div>

          <CustomerTable
            openEdit={(customer) => {
              setSelectedCustomer(customer);
              setShowModal(true);
            }}
          />

          {showModal && (
            <CustomerModal
              closeModal={() => setShowModal(false)}
              customer={selectedCustomer}
            />
          )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;