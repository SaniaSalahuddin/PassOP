import React, { useEffect, useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import eyeIcon from "../assets/icons/eye.png";
import eyeCross from "../assets/icons/eye-cross.png";

const Manager = () => {
  const passwordRef = useRef();
  const [showPasswordState, setShowPasswordState] = useState(false);
  const [form, setForm] = useState({ site: "", username: "", password: "", id: null });
  const [passwordArray, setPasswordArray] = useState([]);

  const togglePassword = () => setShowPasswordState(!showPasswordState);

  const getPassword = async () => {
    let req = await fetch("http://localhost:7000");
    let password = await req.json();
    setPasswordArray(password);
  };

  useEffect(() => {
    getPassword();
  }, []);

  const copyText = (text) => {
    toast("Copied to Clipboard!", { position: "top-right", theme: "dark" });
    navigator.clipboard.writeText(text);
  };

  // CREATE OR UPDATE depending on form.id
 // CREATE OR UPDATE depending on form.id
const handleSave = async () => {
  if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
    if (form.id) {
      // UPDATE
      await fetch("http://localhost:7000/update", {  // ✅ FIXED URL
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: form.id,
          site: form.site,      // ✅ send "site"
          username: form.username,
          password: form.password,
        }),
      });

      toast("Password Updated Successfully!", { position: "top-right", theme: "dark" });
    } else {
      // CREATE
      await fetch("http://localhost:7000", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      toast("Password Saved Successfully!", { position: "top-right", theme: "dark" });
    }

    // Refresh + reset form
    getPassword();
    setForm({ site: "", username: "", password: "", id: null });
  } else {
    toast("Error: Please fill all fields correctly!", { position: "top-right", theme: "dark" });
  }
};


  const deletePassword = async (id) => {
    let c = confirm("Do you really want to delete it?");
    if (c) {
      await fetch("http://localhost:7000", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      getPassword();
      toast("Password Deleted Successfully!", { position: "top-right", theme: "dark" });
    }
  };

  const editPassword = (id) => {
    const item = passwordArray.find((p) => p._id === id);
    if (item) {
      setForm({
        site: item.site,
        username: item.username,
        password: item.password,
        id: item._id,
      });
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="relative">
      <ToastContainer />
      <div className="p-3 relative z-10 md:mycontainer min-h-[88.2vh]">
        <h1 className="text-4xl font-bold text-center mt-[30px]">
          <span className="text-blue-400">&lt;</span>Pass
          <span className="text-blue-500">OP</span>
          <span className="text-blue-500">&gt;</span>
        </h1>
        <p className="text-center text-xl py-3">Your own Password Manager</p>

        {/* FORM */}
        <div className="flex flex-col p-4 mx-20 gap-8 items-center">
          <input
            type="text"
            value={form.site}
            onChange={handleChange}
            placeholder="Enter website URL"
            className="rounded-full border-2 border-blue-500 text-xl w-full p-4 py-2"
            name="site"
            id="site"
          />
          <div className="flex flex-col md:flex-row w-full justify-between gap-8 relative">
            <input
              type="text"
              name="username"
              id="username"
              value={form.username}
              onChange={handleChange}
              className="rounded-full border-2 border-blue-500 w-full p-4 py-2"
              placeholder="Enter Username"
            />
            <input
              type={showPasswordState ? "text" : "password"}
              name="password"
              id="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter Password"
              ref={passwordRef}
              className="rounded-full border-2 border-blue-500 w-full p-4 py-2"
            />
            <span
              className="absolute right-[5px] top-[0px] cursor-pointer"
              onClick={togglePassword}
            >
              <img
                className="p-1"
                width={50}
                src={showPasswordState ? eyeCross : eyeIcon}
                alt="eye"
              />
            </span>
          </div>
        </div>

        {/* BUTTON */}
        <button
          onClick={handleSave}
          className="flex justify-center mx-auto mt-10 items-center border border-blue-900 bg-blue-400 hover:bg-blue-300 rounded-full px-8 py-2 gap-2 w-fit"
        >
          <lord-icon src="https://cdn.lordicon.com/jgnvfzqg.json" trigger="hover"></lord-icon>
          {form.id ? "Update" : "Save"}
        </button>

        {/* PASSWORDS TABLE */}
        <div className="passwords text-center mt-5">
          <h2 className="font-bold text-2xl py-4">Your Passwords</h2>
          {passwordArray.length === 0 && <div>No Password to show</div>}
          {passwordArray.length !== 0 && (
            <table className="table-auto w-full rounded-md overflow-hidden mb-10">
              <thead className="bg-blue-800 text-white">
                <tr>
                  <td className="py-2">Site</td>
                  <td className="py-2">Username</td>
                  <td className="py-2">Password</td>
                  <td className="py-2">Actions</td>
                </tr>
              </thead>
              <tbody className="bg-blue-100">
                {passwordArray.map((item) => (
                  <tr key={item._id}>
                    <td className="py-2 border border-white text-center">
                      <a href={item.site} target="_blank" rel="noreferrer">{item.site}</a>
                    </td>
                    <td className="py-2 border border-white text-center">{item.username}</td>
                    <td className="py-2 border border-white text-center">
                      {"*".repeat(item.password.length)}
                    </td>
                    <td className="py-2 border border-white text-center">
                      <span className="cursor-pointer mx-1" onClick={() => editPassword(item._id)}>
                        <lord-icon src="https://cdn.lordicon.com/gwlusjdu.json" trigger="hover" style={{ width: "25px", height: "25px" }}></lord-icon>
                      </span>
                      <span className="cursor-pointer mx-1" onClick={() => deletePassword(item._id)}>
                        <lord-icon src="https://cdn.lordicon.com/skkahier.json" trigger="hover" style={{ width: "25px", height: "25px" }}></lord-icon>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Manager;
