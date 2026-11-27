
import { useForm } from "react-hook-form";
import { X } from "lucide-react";

function StudentForm({ onClose, onSubmit, initialData }) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: initialData?.name || "",
      email: initialData?.email || "",
      age: initialData?.age ?? "",
      course: initialData?.course || ""
    }
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="form-header">
          <div>
            <h2>{initialData ? "Edit Student" : "Add New Student"}</h2>
            <p>
              {initialData
                ? "Update student information"
                : "Enter student information below"}
            </p>
          </div>

          <button type="button" className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <label>Student Name</label>
          <input
            placeholder="Enter full name"
            {...register("name", {
              required: "Name is required",
              validate: (value) =>
                value.trim().length >= 3 ||
                "Name must contain at least 3 characters"
            })}
          />
          <p className="error">{errors.name?.message}</p>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Enter a valid email address"
              }
            })}
          />
          <p className="error">{errors.email?.message}</p>

          <label>Age</label>
          <input
            type="number"
            placeholder="Enter age"
            {...register("age", {
              required: "Age is required",
              valueAsNumber: true,
              min: {
                value: 16,
                message: "Minimum age is 16"
              },
              max: {
                value: 60,
                message: "Maximum age is 60"
              }
            })}
          />
          <p className="error">{errors.age?.message}</p>

          <label>Course</label>
          <select
            {...register("course", {
              required: "Please select a course"
            })}
          >
            <option value="">Select course</option>
            <option value="React JS">React JS</option>
            <option value="JavaScript">JavaScript</option>
            <option value="Python">Python</option>
            <option value="HTML & CSS">HTML & CSS</option>
          </select>
          <p className="error">{errors.course?.message}</p>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="submit-btn">
              {initialData ? "Update Student" : "Add Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;
