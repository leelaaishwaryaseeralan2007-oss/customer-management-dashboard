import { useContext } from "react";
import { CustomerContext } from "../context/CustomerContext";
import {
  FaUsers,
  FaUserCheck,
  FaUserTimes,
  FaDollarSign,
} from "react-icons/fa";

function DashboardCard() {
  const { customers } = useContext(CustomerContext);

  const totalCustomers = customers.length;

  const activeCustomers = customers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const inactiveCustomers = customers.filter(
    (customer) => customer.status === "Inactive"
  ).length;

  // Demo Revenue
  const revenue = customers.length * 5000;

  return (
    <div className="dashboard-cards">

      <div className="card blue">
        <FaUsers className="card-icon" />
        <div>
          <h3>Total Customers</h3>
          <h2>{totalCustomers}</h2>
        </div>
      </div>

      <div className="card green">
        <FaUserCheck className="card-icon" />
        <div>
          <h3>Active Customers</h3>
          <h2>{activeCustomers}</h2>
        </div>
      </div>

      <div className="card red">
        <FaUserTimes className="card-icon" />
        <div>
          <h3>Inactive Customers</h3>
          <h2>{inactiveCustomers}</h2>
        </div>
      </div>

      <div className="card orange">
        <FaDollarSign className="card-icon" />
        <div>
          <h3>Revenue</h3>
          <h2>₹{revenue.toLocaleString()}</h2>
          <small>+12% this month</small>
        </div>
      </div>

    </div>
  );
}

export default DashboardCard;