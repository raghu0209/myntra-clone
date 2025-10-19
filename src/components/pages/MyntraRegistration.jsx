import { useState } from "react";
import { ref, set } from "firebase/database";
import { database } from "../../firebase";
import { Link, useNavigate } from "react-router-dom";

const writeUserData = async (name, email, mobileNumber, password) => {
  try {
    const userRef = ref(database, "users/" + mobileNumber);
    await set(userRef, {
      username: name,
      email: email,
      mobile: mobileNumber,
      password: password,
      orders: [],
      cart: [],
    });
    console.log("Data saved successfully!");
  } catch (error) {
    console.error("The write failed:", error);
  }
};

export default function MyntraRegistration() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    mobile: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // -------------------- VALIDATION RULES --------------------
  const validationRules = {
    name: {
      pattern: /^[a-zA-Z\s]{2,50}$/,
      message: "Name must be 2-50 characters and contain only letters",
    },
    email: {
      pattern: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      message: "Please enter a valid email address",
    },
    password: {
      pattern:
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      message:
        "Password must be 8+ characters with uppercase, lowercase, number and special character",
    },
    mobile: {
      pattern: /^[6-9]\d{9}$/,
      message: "Please enter a valid 10-digit Indian mobile number",
    },
  };

  const validateField = (name, value) => {
    const rule = validationRules[name];
    if (!value.trim()) return "This field is required";
    if (!rule.pattern.test(value)) return rule.message;
    return "";
  };

  // -------------------- HANDLERS --------------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      password: true,
      mobile: true,
    });

    if (Object.keys(newErrors).length === 0) {
      writeUserData(
        formData.name,
        formData.email,
        formData.mobile,
        formData.password
      );
      alert("Registration successful! Welcome to Myntra.");
      navigate("/login");
    }
  };

  // -------------------- UI --------------------
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-gray-50 to-white p-4 dark:from-gray-900 dark:to-gray-800">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-gray-100 p-8 transition-transform hover:scale-[1.01] dark:bg-gray-800 dark:border-gray-700 dark:shadow-none">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-pink-600 mb-1 tracking-tight">
            Myntra
          </h1>
          <p className="text-gray-700 font-medium">Create Account ✨</p>
          <p className="text-gray-500 text-sm mt-1">
            Join India's favorite fashion destination
          </p>
        </div>

        {/* Form */}
        <div className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-2.5 border rounded-lg bg-gray-50 focus:bg-white transition-all focus:ring-2 focus:ring-pink-500 focus:outline-none dark:bg-gray-700 dark:text-white ${
                errors.name && touched.name
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
              placeholder="Enter your full name"
            />
            {errors.name && touched.name && (
              <p className="text-red-500 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-2.5 border rounded-lg bg-gray-50 focus:bg_white transition-all focus:ring-2 focus:ring-pink-500 focus:outline-none dark:bg-gray-700 dark:text-white ${
                errors.email && touched.email
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
              placeholder="example@email.com"
            />
            {errors.email && touched.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full px-4 py-2.5 border rounded-lg bg_gray-50 focus:bg-white transition-all focus:ring-2 focus:ring-pink-500 focus:outline-none dark:bg-gray-700 dark:text-white ${
                  errors.password && touched.password
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Create a strong password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-sm text-gray-500 hover:text-pink-600 transition-colors"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && touched.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          {/* Mobile */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mobile Number
            </label>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength="10"
              className={`w-full px-4 py-2.5 border rounded-lg bg-gray-50 focus:bg-white transition-all focus:ring-2 focus:ring-pink-500 focus:outline-none dark:bg-gray-700 dark:text-white ${
                errors.mobile && touched.mobile
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
              placeholder="10-digit mobile number"
            />
            {errors.mobile && touched.mobile && (
              <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
            )}
          </div>

          {/* Register Button */}
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all hover:scale-[1.02]"
          >
            REGISTER
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-pink-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
