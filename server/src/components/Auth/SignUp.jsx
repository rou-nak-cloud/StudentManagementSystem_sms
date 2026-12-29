import { useForm } from "react-hook-form";
import Button from "../projectComponents/Button";
import { Link } from "react-router-dom";
import { useState } from "react";
import { EyeOffIcon, EyeIcon } from "lucide-react";
import authBg2 from "../../assets/authBg2.jpg";

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const passwordValue = watch("password");

  const onSubmit = (data) => {
    console.log("SignUp", data);
    reset();
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  return (
    <div
      style={{ backgroundImage: `url(${authBg2})`, opacity: 0.9 }}
      className="wrapper flex h-screen items-center justify-center bg-cover bg-center bg-no-repeat"
    >
      <div className="flex h-[65%] w-[80%] flex-col items-center justify-around">
        <h2 className="text-accent/90 mb-10">Sign Up</h2>
        <div className="formBox border-accent/10 bg-accent/5 w-full rounded-xl border md:w-[40%]">
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col items-center justify-center gap-5 p-6 bg-surface/95 rounded-lg"
          >
            <div className="w-full">
              <input
                type="text"
                placeholder="Enter your Full Name"
                {...register("name", {
                  required: "Full name is required",
                  minLength: {
                    value: 3,
                    message: "Name must be at least 3 characters",
                  },
                })}
                className="border-amber/30 focus:ring-accent/50 active:focus:ring-1 shadow-accent/20 text-md w-full rounded-xl border px-4 py-3 shadow-2xl duration-200 ease-in outline-none focus:ring-2"
              />
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
            </div>

            <div className="w-full">
              <input
                type="email"
                placeholder="Enter your Email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
                className="border-amber/30 focus:ring-accent/50 active:focus:ring-1 shadow-accent/20 text-md w-full rounded-xl border px-4 py-3 shadow-2xl duration-200 ease-in outline-none focus:ring-2"
              />
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
            </div>

            <div className="w-full">
              <div className="passwordField relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a Password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                  className="border-amber/30 focus:ring-accent/50 active:focus:ring-1 text-md w-full rounded-xl border px-4 py-3 duration-200 ease-in outline-none focus:ring-2"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide Password" : "Show Password"}
                  className="absolute inset-y-0 right-0 flex items-center pr-2 text-ink/60 hover:text-ink/80 cursor-pointer duration-150 ease-in"
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>
              )}
            </div>

            <div className="w-full">
              <div className="passwordField relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your Password"
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: (value) => value === passwordValue || "Passwords do not match",
                  })}
                  className="border-amber/30 focus:ring-accent/50 active:focus:ring-1 text-md w-full rounded-xl border px-4 py-3 duration-200 ease-in outline-none focus:ring-2"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={showConfirmPassword ? "Hide Password" : "Show Password"}
                  className="absolute inset-y-0 right-0 flex items-center pr-2 text-ink/60 hover:text-ink/80 cursor-pointer duration-150 ease-in"
                >
                  {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-500">{errors.confirmPassword.message}</p>
              )}
            </div>

            <Button type="submit" disabled={isSubmitting}>
              Sign Up
            </Button>

            <p>
              Already have an account?{" "}
              <Link to="/login">
                <span className="text-accent hover:text-accent/80 cursor-pointer font-bold">
                  Log In
                </span>
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
