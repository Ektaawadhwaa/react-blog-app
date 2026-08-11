import Button from "./Button";
import Logo from "./Logo";
import Input from "./Input";
import authService from "../appwrite/auth";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../store/authSlice";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { useState } from "react";

function Signup() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [error, setError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm();

    const create = async (data) => {
        setError("");

        try {
            // Create account + automatically login
            const account = await authService.createAccount(data);

            if (!account) {
                setError("Unable to create account. Please try again.");
                return;
            }

            // Get the currently logged-in Appwrite user
            const currentUser = await authService.getCurrentUser();

            if (currentUser) {
                dispatch(login(currentUser));
                navigate("/");
            } else {
                setError("Account created, but login could not be completed.");
            }
        } catch (error) {
            console.error("Signup :: create :: error", error);
            setError(error.message || "Something went wrong. Please try again.");
        }
    };

    return (
        <div className="flex items-center justify-center w-full px-4">
            <div className="mx-auto w-full max-w-md bg-white rounded-2xl p-8 sm:p-10 border border-hairline shadow-card">

                <div className="mb-5 flex justify-center">
                    <Logo width="44px" />
                </div>

                <h2 className="text-center text-2xl font-display font-semibold text-ink">
                    Create your account
                </h2>

                <p className="mt-2 text-center text-sm text-ink-soft">
                    Already have an account?&nbsp;

                    <Link
                        to="/login"
                        className="font-medium text-pine hover:text-pine-bright transition-colors"
                    >
                        Sign in
                    </Link>
                </p>

                {error && (
                    <p className="mt-6 text-center text-sm text-danger bg-danger/5 border border-danger/20 rounded-lg py-2 px-3">
                        {error}
                    </p>
                )}

                <form
                    onSubmit={handleSubmit(create)}
                    className="mt-7"
                >
                    <div className="space-y-4">

                        {/* Name */}
                        <div>
                            <Input
                                label="Full name"
                                placeholder="Enter your full name"
                                {...register("name", {
                                    required: "Full name is required",
                                })}
                            />

                            {errors.name && (
                                <p className="mt-1 text-sm text-danger">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <Input
                                label="Email"
                                placeholder="you@example.com"
                                type="email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Please enter a valid email address",
                                    },
                                })}
                            />

                            {errors.email && (
                                <p className="mt-1 text-sm text-danger">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <Input
                                label="Password"
                                placeholder="At least 8 characters"
                                type="password"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 8,
                                        message: "Password must be at least 8 characters",
                                    },
                                })}
                            />

                            {errors.password && (
                                <p className="mt-1 text-sm text-danger">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            className="w-full mt-2"
                            disabled={isSubmitting}
                        >
                            {isSubmitting
                                ? "Creating account…"
                                : "Create account"}
                        </Button>

                    </div>
                </form>
            </div>
        </div>
    );
}

export default Signup;