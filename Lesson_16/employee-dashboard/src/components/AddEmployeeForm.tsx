import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { EmployeeFormData } from "../types/EmployeeFormData";

type AddEmployeeFormProps = {
  readonly onCancel: () => void;
  readonly onSubmit: (data: EmployeeFormData) => void;
};

type FormErrors = {
  name?: string;
  role?: string;
  department?: string;
};

function AddEmployeeForm({onCancel, onSubmit}:AddEmployeeFormProps) {
  const [formData , setFormData] = useState<EmployeeFormData>({
    name: "",
    role: "",
    department: "",
    isActive: true
  })
  const [errors , setErrors] = useState<FormErrors>({})
  function handleInputChange(event: ChangeEvent<HTMLInputElement>): void {
    const { name, value } = event.currentTarget;
    
    setFormData(prevFormData => {
        return {...prevFormData, [name]: value};
    });
   }
    function handleActiveChange(event: ChangeEvent<HTMLInputElement>): void {
    const checked = event.currentTarget.checked;
     setFormData(prevFormData => {
        return {...prevFormData, isActive: checked};
    });
    }
     function validateForm(): FormErrors {
  const newErrors: FormErrors = {};

  if (!formData.name.trim()) {
    newErrors.name = "Full name is required";
  }
  if (!formData.role.trim()) {
    newErrors.role = "Full role is required";
  }
  if (!formData.department.trim()) {
    newErrors.department = "Full department is required";
  }
  return newErrors;
}

    function handleSubmit(event: FormEvent<HTMLFormElement>): void {
        event.preventDefault();
        const newErrors = validateForm();
        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0){
            return;
        }
        onSubmit(formData);
    }



 return (
  <form className="add-employee-form" onSubmit={handleSubmit}>
    <h2>Add New Employee</h2>

    <div className="form-fields">
      <label className="form-field">
        Full Name
        <input type="text" name="name" placeholder="Enter full name"
          value={formData.name} onChange={handleInputChange}/>
          {errors.name && (<span className="form-error">{errors.name}</span>)}
      </label>

      <label className="form-field">
        Role
        <input type="text" name="role" placeholder="Enter role"
          value={formData.role} onChange={handleInputChange}/>
          {errors.role && (<span className="form-error">{errors.role}</span>)}
      </label>

      <label className="form-field">
        Department
        <input type="text" name="department" placeholder="Enter department"
          value={formData.department} onChange={handleInputChange}/>
          {errors.department && (<span className="form-error">{errors.department}</span>)}
      </label>
    </div>

    <label className="form-checkbox">
      <input type="checkbox" name="isActive" checked={formData.isActive}
        onChange={handleActiveChange}/>
      Active Employee
    </label>

    <div className="form-actions">
      <button type="button" className="cancel-button"
        onClick={onCancel}>
        Cancel
      </button>

      <button type="submit" className="save-button">
        Save Employee
      </button>
    </div>
  </form>
);
}

export default AddEmployeeForm;