import { AppContext } from "../context/AppContext";
import axios from "axios";
import { showSuccess, showError } from "../utils/toastSound";
import { useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";

const Login = () => {
  const [state, setState] = useState("Sign Up");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const { backendUrl, token, setToken } = useContext(AppContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (state === "Sign Up") {
        const { data } = await axios.post(backendUrl + "/api/user/register", {
          name,
          email,
          password,
        });

        if (data.success) {
          showSuccess("Account created successfully");

          localStorage.setItem("token", data.token);

          setToken(data.token);
        } else {
          showError(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });

        if (data.success) {
          showSuccess("Login successfully");

          localStorage.setItem("token", data.token);

          setToken(data.token);
        } else {
          showError(data.message);
        }
      }
    } catch (error) {
      console.log(error);

      showError(error.message);
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [navigate, token]);

  return (
    <section
      className="
  relative
  flex
  min-h-[82vh]
  items-center
  justify-center
  overflow-hidden
  px-4
  py-12
  sm:px-6
"
    >
      {/* Background Decorations */}

      <div
        className="
    pointer-events-none
    absolute
    left-[-100px]
    top-[-80px]
    h-64
    w-64
    rounded-full
    bg-[#087F8C]/10
    blur-3xl
  "
      />

      <div
        className="
    pointer-events-none
    absolute
    bottom-[-100px]
    right-[-100px]
    h-72
    w-72
    rounded-full
    bg-[#16A6A1]/10
    blur-3xl
  "
      />

      <form
        onSubmit={onSubmitHandler}
        className="
      relative
      z-10
      w-full
      max-w-md
      overflow-hidden
      rounded-3xl
      border
      border-[#DCE9E9]
      bg-white
      shadow-xl
    "
      >
        {/* Top Section */}

        <div
          className="
      relative
      overflow-hidden
      bg-[#087F8C]
      px-7
      py-9
      text-center
      sm:px-10
    "
        >
          <div
            className="
        absolute
        -right-12
        -top-12
        h-36
        w-36
        rounded-full
        bg-[#16A6A1]/20
      "
          />

          <div
            className="
        absolute
        -bottom-16
        -left-12
        h-32
        w-32
        rounded-full
        bg-white/5
      "
          />

          <div
            className="
        relative
        z-10
      "
          >
            <div
              className="
  mx-auto
  flex
  h-16
  w-25
  items-center
  justify-center
  rounded-2xl
  bg-white
  p-2
  shadow-lg
"
            >
              <img
                src={assets.logo}
                alt="R3AYA"
                className="w-full h-full object-contain"
              />
            </div>

            <p
              className="
          mt-5
          text-3xl
          font-semibold
          text-white
        "
            >
              {state === "Sign Up" ? "Create Account" : "Welcome Back"}
            </p>

            <p
              className="
          mx-auto
          mt-2
          max-w-xs
          text-sm
          leading-6
          text-[#E3F4F3]
        "
            >
              {state === "Sign Up"
                ? "Create your account and book your appointment easily."
                : "Log in to manage your appointments and profile."}
            </p>
          </div>
        </div>

        {/* Form Section */}

        <div
          className="
      flex
      flex-col
      gap-5
      px-7
      py-8
      sm:px-10
    "
        >
          {/* Full Name */}

          {state === "Sign Up" ? (
            <div className="w-full">
              <label
                className="
              mb-2
              block
              text-sm
              font-medium
              text-[#183B45]
            "
              >
                Full Name
              </label>

              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                className="
                w-full
                rounded-xl
                border
                border-[#DCE9E9]
                bg-[#F4FAFA]
                px-4
                py-3
                text-sm
                text-[#183B45]
                outline-none
                transition-all
                duration-300
                placeholder:text-[#8DA1A5]
                focus:border-[#087F8C]
                focus:bg-white
                focus:ring-4
                focus:ring-[#087F8C]/10
              "
                type="text"
                placeholder="Enter your full name"
                required
              />
            </div>
          ) : null}

          {/* Email */}

          <div className="w-full">
            <label
              className="
          mb-2
          block
          text-sm
          font-medium
          text-[#183B45]
        "
            >
              Email Address
            </label>

            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="
            w-full
            rounded-xl
            border
            border-[#DCE9E9]
            bg-[#F4FAFA]
            px-4
            py-3
            text-sm
            text-[#183B45]
            outline-none
            transition-all
            duration-300
            placeholder:text-[#8DA1A5]
            focus:border-[#087F8C]
            focus:bg-white
            focus:ring-4
            focus:ring-[#087F8C]/10
          "
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Password */}

          <div className="w-full">
            <label
              className="
          mb-2
          block
          text-sm
          font-medium
          text-[#183B45]
        "
            >
              Password
            </label>

            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="
            w-full
            rounded-xl
            border
            border-[#DCE9E9]
            bg-[#F4FAFA]
            px-4
            py-3
            text-sm
            text-[#183B45]
            outline-none
            transition-all
            duration-300
            placeholder:text-[#8DA1A5]
            focus:border-[#087F8C]
            focus:bg-white
            focus:ring-4
            focus:ring-[#087F8C]/10
          "
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          {/* Submit Button */}

          <button
            type="submit"
            className="
          mt-2
          w-full
          rounded-xl
          bg-[#087F8C]
          py-3.5
          text-base
          font-medium
          text-white
          shadow-md
          transition-all
          duration-300
          hover:-translate-y-0.5
          hover:bg-[#066873]
          hover:shadow-lg
          active:translate-y-0
          active:scale-[0.98]
        "
          >
            {state === "Sign Up" ? "Create Account" : "Login"}
          </button>

          {/* Switch Between Login and Sign Up */}

          {state === "Sign Up" ? (
            <p
              className="
            text-center
            text-sm
            text-[#647A80]
          "
            >
              Already have an account?
              <span
                onClick={() => setState("Login")}
                className="
                ml-1
                cursor-pointer
                font-medium
                text-[#087F8C]
                transition-colors
                hover:text-[#05545C]
              "
              >
                Login here
              </span>
            </p>
          ) : (
            <p
              className="
            text-center
            text-sm
            text-[#647A80]
          "
            >
              Don&apos;t have an account?
              <span
                onClick={() => setState("Sign Up")}
                className="
                ml-1
                cursor-pointer
                font-medium
                text-[#087F8C]
                transition-colors
                hover:text-[#05545C]
              "
              >
                Create one
              </span>
            </p>
          )}

          {/* Bottom Message */}

          <p
            className="
        border-t
        border-[#DCE9E9]
        pt-4
        text-center
        text-xs
        leading-5
        text-[#8DA1A5]
      "
          >
            Book appointments with trusted healthcare professionals.
          </p>
        </div>
      </form>
    </section>
  );
};

export default Login;
