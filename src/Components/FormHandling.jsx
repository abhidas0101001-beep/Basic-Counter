import React, { useState } from "react";

const FormHandling = () => {
  const [name, setName] = useState("");
  return (
    <div className="m-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert(`Form submitted with name: ${name}`);
          setName("");
        }}
      >
        <div className="my-2">
          <label htmlFor="name" className="mr-2">
            Name:
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-sm border border-solid px-1.5 py-1 focus:border-blue-900 focus:outline-none"
          />
        </div>
        <button className="rounded-sm border border-solid px-1.5 py-1">
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormHandling;
