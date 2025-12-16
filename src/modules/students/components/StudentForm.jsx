import React, { useState } from "react";
import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";

const StudentForm = ({ initialData = {}, onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    firstName: initialData.firstName || "",
    lastName: initialData.lastName || "",
    email: initialData.email || "",
    phone: initialData.phone || "",
    dob: initialData.dob || "",
    gender: initialData.gender || "",
    bloodGroup: initialData.bloodGroup || "",
    address: initialData.address || "",
    class: initialData.class || "",
    section: initialData.section || "",
    rollNumber: initialData.rollNumber || "",
    parentName: initialData.parentName || "",
    parentPhone: initialData.parentPhone || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">
          Personal Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Input
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
          <Input
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
          <Select
            label="Gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            options={[
              { value: "male", label: "Male" },
              { value: "female", label: "Female" },
              { value: "other", label: "Other" },
            ]}
          />
          <Input
            label="Date of Birth"
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
          />
          <Select
            label="Blood Group"
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleChange}
            options={[
              { value: "A+", label: "A+" },
              { value: "A-", label: "A-" },
              { value: "B+", label: "B+" },
              { value: "B-", label: "B-" },
              { value: "O+", label: "O+" },
              { value: "O-", label: "O-" },
            ]}
          />
          <Input
            label="Email (Optional)"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">
          Academic Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Select
            label="Class"
            name="class"
            value={formData.class}
            onChange={handleChange}
            required
            options={[
              { value: "1", label: "Class 1" },
              { value: "2", label: "Class 2" },
              { value: "9", label: "Class 9" },
              { value: "10", label: "Class 10" },
            ]}
          />
          <Select
            label="Section"
            name="section"
            value={formData.section}
            onChange={handleChange}
            required
            options={[
              { value: "A", label: "Section A" },
              { value: "B", label: "Section B" },
              { value: "C", label: "Section C" },
            ]}
          />
          <Input
            label="Roll Number"
            name="rollNumber"
            value={formData.rollNumber}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">
          Parent / Guardian Info
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Parent Name"
            name="parentName"
            value={formData.parentName}
            onChange={handleChange}
            required
          />
          <Input
            label="Parent Phone"
            name="parentPhone"
            value={formData.parentPhone}
            onChange={handleChange}
            required
          />
          <div className="md:col-span-2">
            <Input
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => window.history.back()}
        >
          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading}>
          Save Student
        </Button>
      </div>
    </form>
  );
};

export default StudentForm;
