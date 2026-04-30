import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginUser } from "../../../api/auth.api";
import { setCredentials } from "../authSlice";
import type { AppDispatch } from "../../../store/store";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { loginSchema, type LoginFormData } from "../../../types/auth.types";

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    setApiError("");

    try {
      const res = await loginUser(data);
      const { user, token } = res.data.data;
      dispatch(setCredentials({ user, token }));
      navigate("/dashboard");
    } catch (err: any) {
      const message = err.message || "Login failed. Please try again.";
      setApiError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <h1 className="auth-card-title">Welcome back</h1>
      <p className="auth-card-subtitle">Log in to continue your interview prep</p>

      {apiError && <div className="auth-error" role="alert">{apiError}</div>}

      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Input
          id="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          error={errors.email?.message}
          autoComplete="email"
          {...register("email")}
        />

        <Input
          id="password"
          type="password"
          label="Password"
          placeholder="Enter your password"
          error={errors.password?.message}
          autoComplete="current-password"
          {...register("password")}
        />

        <Button type="submit" fullWidth loading={loading}>
          {loading ? "Logging in…" : "Log In"}
        </Button>
      </form>

      <p className="auth-footer-text">
        Don't have an account?{" "}
        <Link to="/signup">Create one free</Link>
      </p>
    </div>
  );
}
