import { useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import { CustomerContext } from "../context/CustomerContext";

function CustomerModal({ closeModal, customer }) {
  const { addCustomer, updateCustomer } = useContext(CustomerContext);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Fill form when editing
  useEffect(() => {
    if (customer) {
      reset({
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
      });
    } else {
      reset({
        name: "",
        email: "",
        phone: "",
      });
    }
  }, [customer, reset]);

  // Submit Form
  const onSubmit = (data) => {
    if (customer) {
      updateCustomer({
        ...customer,
        ...data,
      });
    } else {
      addCustomer({
        id: Date.now(),
        ...data,
        status: "Active",
      });
    }

    reset();
    closeModal();
  };

  return (
    <div className="modal-overlay">
      <div className="customer-modal">

        <h2>
          {customer ? "Edit Customer" : "Add Customer"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Name */}

          <input
            type="text"
            placeholder="Enter Name"
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 3,
                message: "Minimum 3 characters required",
              },
            })}
          />

          {errors.name && (
            <p className="error">{errors.name.message}</p>
          )}

          {/* Email */}

          <input
            type="email"
            placeholder="Enter Email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Invalid Email",
              },
            })}
          />

          {errors.email && (
            <p className="error">{errors.email.message}</p>
          )}

          {/* Phone */}

          <input
            type="text"
            placeholder="Enter Phone"
            {...register("phone", {
              required: "Phone Number is required",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Phone must be exactly 10 digits",
              },
            })}
          />

          {errors.phone && (
            <p className="error">{errors.phone.message}</p>
          )}

          <div className="modal-buttons">

            <button type="submit">
              {customer ? "Update" : "Save"}
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={closeModal}
            >
              Cancel
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default CustomerModal;