import { useContext, useState } from "react";
import { ref, get } from "firebase/database";
import { database } from "../../firebase";
import { useNavigate, Link } from "react-router-dom";
import UserContext from "../../contexts/UserContext";

export default function MyntraLogin() {
  const { login } = useContext(UserContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    mobile: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // -------------------- VALIDATION --------------------
  const validateMobile = (value) => {
    if (!value.trim()) return "Mobile number is required";
    const mobilePattern = /^[6-9]\d{9}$/;
    return mobilePattern.test(value)
      ? ""
      : "Please enter a valid 10-digit mobile number";
  };

  const validatePassword = (value) => {
    if (!value.trim()) return "Password is required";
    if (value.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  // -------------------- EVENT HANDLERS --------------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      let error =
        name === "mobile"
          ? validateMobile(value)
          : name === "password"
          ? validatePassword(value)
          : "";
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    let error =
      name === "mobile"
        ? validateMobile(value)
        : name === "password"
        ? validatePassword(value)
        : "";
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const getData = async (mobile, password) => {
    try {
      const dbRef = ref(database, "users/" + mobile);
      const snapshot = await get(dbRef);
      if (snapshot.exists()) {
        const userData = snapshot.val();
        if (userData.password === password && userData.mobile === mobile) {
          login({
            name: userData.username,
            email: userData.email,
            mobile: userData.mobile,
            orders: userData.orders || [],
            cart: userData.cart || [],
          });
          return true;
        }
      }
      return false;
    } catch (error) {
      console.error("Error getting data:", error);
      return false;
    }
  };

  const handleSubmit = () => {
    const newErrors = {
      mobile: validateMobile(formData.mobile),
      password: validatePassword(formData.password),
    };

    setErrors(newErrors);
    setTouched({ mobile: true, password: true });

    if (!newErrors.mobile && !newErrors.password) {
      getData(formData.mobile, formData.password)
        .then((isValid) => {
          if (isValid) {
            alert("Login successful! Welcome back to Myntra.");
            navigate("/");
          } else {
            alert("Invalid mobile number or password. Please try again.");
          }
        })
        .catch(() => {
          alert("Something went wrong. Please try again later.");
        });
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSubmit();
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
          <p className="text-gray-700 font-medium">Welcome Back 👋</p>
          <p className="text-gray-500 text-sm mt-1">
            Login to continue shopping
          </p>
        </div>

        {/* Form */}
        <div className="space-y-5">
          {/* Mobile Number */}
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
              onKeyPress={handleKeyPress}
              maxLength="10"
              className={`w-full px-4 py-2.5 border rounded-lg bg-gray-50 focus:bg-white transition-all focus:ring-2 focus:ring-pink-500 focus:outline-none dark:bg-gray-700 dark:text-white ${
                errors.mobile && touched.mobile
                  ? "border-red-500"
                  : "border-gray-300"
              }`}
              placeholder="Enter 10-digit mobile number"
            />
            {errors.mobile && touched.mobile && (
              <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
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
                onKeyPress={handleKeyPress}
                className={`w-full px-4 py-2.5 border rounded-lg bg-gray-50 focus:bg-white transition-all focus:ring-2 focus:ring-pink-500 focus:outline-none dark:bg-gray-700 dark:text-white ${
                  errors.password && touched.password
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
                placeholder="Enter your password"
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

          {/* Remember Me */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="mr-2 cursor-pointer accent-pink-500" />
              <span className="text-gray-600">Remember me</span>
            </label>
          </div>

          {/* Login Button */}
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white py-3 rounded-lg font-semibold shadow-md hover:shadow-lg transition-all hover:scale-[1.02]"
          >
            LOGIN
          </button>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-600">
          New to Myntra?{" "}
          <Link
            to="/register"
            className="text-pink-600 font-semibold hover:underline"
          >
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
