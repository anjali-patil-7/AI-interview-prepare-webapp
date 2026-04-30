import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerUser } from "../../../api/auth.api";
import { setCredentials } from "../authSlice";
import type { AppDispatch } from "../../../store/store";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { registerSchema, type RegisterFormData } from "../../../types/auth.types";

export default function SignUpPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    setLoading(true);
    setApiError("");

    try {
      const res = await registerUser(data);
      const { user, token } = res.data.data;
      dispatch(setCredentials({ user, token }));
      navigate("/dashboard");
    } catch (err: any) {
      const message = err.message || "Registration failed. Please try again.";
      setApiError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <h1 className="auth-card-title">Create your account</h1>
      <p className="auth-card-subtitle">
        Start preparing for interviews with AI — it's free
      </p>

      {apiError && <div className="auth-error" role="alert">{apiError}</div>}

      <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Input
          id="name"
          type="text"
          label="Full name"
          placeholder="Jane Smith"
          error={errors.name?.message}
          autoComplete="name"
          {...register("name")}
        />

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
          placeholder="At least 8 characters"
          error={errors.password?.message}
          autoComplete="new-password"
          {...register("password")}
        />

        <Button type="submit" fullWidth loading={loading}>
          {loading ? "Creating account…" : "Create Account"}
        </Button>
      </form>

      <p className="auth-footer-text">
        Already have an account?{" "}
        <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}
