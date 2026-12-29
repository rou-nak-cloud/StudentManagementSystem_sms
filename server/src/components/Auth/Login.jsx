import { useForm } from "react-hook-form";
import Button from "../projectComponents/Button";
import { Link } from "react-router-dom";
import { useState } from "react";
import { EyeOffIcon, EyeIcon } from "lucide-react";
// import authBg from "../../assets/authBg.jpg";
import authBg2 from "../../assets/authBg2.jpg";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data) => {
    console.log("LogIn", data);
    reset();
    setShowPassword(false);
  };

  return (
    <>
      <div
        style={{ backgroundImage: `url(${authBg2})`, opacity: 0.9 }}
        className="wrapper h-screen flex justify-center items-center bg-cover bg-center bg-no-repeat px-2"
      >
        <div className="flex flex-col h-[50%] w-[80%] items-center justify-around ">
          <h2 className="text-accent/90 mb-15 ">Log In</h2>
          <div className="formBox w-full md:w-[40%] border border-accent/10 bg-accent/5 rounded-xl">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="flex p-6 flex-col items-center justify-center gap-5 bg-surface/90 rounded-lg"
            >
              <div className="w-full">
                <input
                  type="email"
                  name="email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address",
                    },
                  })}
                  placeholder="Enter your Email"
                  className="px-4 py-3 outline-none border border-amber/30 focus:ring-2 focus:ring-accent/50 rounded-xl active:focus:ring-1 shadow-2xl shadow-accent/30 duration-200 ease-in w-full text-md"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>
              <div className="w-full">
                <div className="passwordField relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                      },
                    })}
                    placeholder="Enter your Password"
                    className="px-4 py-3 outline-none border border-amber/30 focus:ring-2 focus:ring-accent/50 rounded-xl active:focus:ring-1 duration-200 ease-in w-full text-md"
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
              <Button type="submit" disabled={isSubmitting}>
                Log In
              </Button>
              <p className="">
                Already have an account?{" "}
                <Link to="/signup">
                  <span className="text-accent font-bold cursor-pointer hover:text-accent/80">
                    Sign Up
                  </span>
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
